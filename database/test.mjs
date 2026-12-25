import test from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import pg from 'pg';

test('isolamento, RBAC, período experimental e idempotência', async t => {
  const db = new pg.Client({connectionString: process.env.DATABASE_URL});
  await db.connect();
  const query = (sql, params) => db.query(sql, params);
  const [user, a, b, product, operation] = Array.from({length:5}, () => randomUUID());
  async function denied(sql, params, code) {
    await query('SAVEPOINT tentativa');
    await assert.rejects(query(sql, params), {code});
    await query('ROLLBACK TO tentativa');
  }
  try {
    await query('BEGIN');
    await query('INSERT INTO usuarios(id,email) VALUES ($1,$2)', [user,user+'@example.invalid']);
    await query("INSERT INTO negocios(id,nome) VALUES ($1,'A'),($2,'B')",[a,b]);
    await query("INSERT INTO membros_negocio VALUES ($1,$2,'proprietario')",[a,user]);
    await t.test('72 horas exatas, sem reinício', async () => {
      const result = await query("INSERT INTO periodos_experimentais(id_usuario) VALUES ($1) RETURNING fim-inicio=interval '72 hours' AS valido",[user]);
      assert.equal(result.rows[0].valido,true);
      await denied('INSERT INTO periodos_experimentais(id_usuario) VALUES ($1)',[user],'23505');
    });
    const insert = "INSERT INTO produtos(id_negocio,id,nome,custo) VALUES ($1,$2,'Perfume',98.90)";
    await query(insert,[b,product]);
    await query('SET LOCAL ROLE lucra_app');
    const context = "SELECT set_config('app.usuario',$1,true),set_config('app.negocio',$2,true)";
    await t.test('nega sem contexto e com negócio sem vínculo',async () => {
      assert.equal((await query('SELECT * FROM produtos')).rowCount,0);
      await query(context,[user,b]);
      assert.equal((await query('SELECT * FROM produtos')).rowCount,0);
      await denied(insert,[b,randomUUID()],'42501');
    });
    await query(context,[user,a]);
    await t.test('proprietário só altera seu negócio',async () => {
      await query(insert,[a,product]);
      assert.deepEqual((await query('SELECT id_negocio FROM produtos')).rows,[{id_negocio:a}]);
      await denied('UPDATE produtos SET id_negocio=$1',[b],'42501');
      await denied('UPDATE produtos SET custo=-1',[],'23514');
    });
    await t.test('operação duplicada bloqueada',async () => {
      const sql = "INSERT INTO operacoes_sync(id_negocio,id_operacao,resumo_requisicao,resultado) VALUES ($1,$2,'teste','{}')";
      await query(sql,[a,operation]);
      await denied(sql,[a,operation],'23505');
    });
    await query('RESET ROLE');
    await query("UPDATE membros_negocio SET papel='leitor' WHERE id_usuario=$1",[user]);
    await query('SET LOCAL ROLE lucra_app');
    await t.test('leitor pode consultar mas não gravar',async () => {
      assert.equal((await query('SELECT * FROM produtos')).rowCount,1);
      assert.equal((await query('UPDATE produtos SET custo=1')).rowCount,0);
      await denied(insert,[a,randomUUID()],'42501');
    });
  } finally {
    await query('ROLLBACK');
    await db.end();
  }
});
