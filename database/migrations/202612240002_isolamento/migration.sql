BEGIN;
ALTER TABLE usuarios ADD CHECK (email = lower(btrim(email)) AND email <> '');
ALTER TABLE negocios ADD CHECK (btrim(nome) <> '');
ALTER TABLE membros_negocio ADD CHECK (papel IN ('proprietario','colaborador','leitor'));
CREATE UNIQUE INDEX proprietario_unico ON membros_negocio(id_negocio) WHERE papel='proprietario';
ALTER TABLE periodos_experimentais ADD CHECK (fim - inicio = interval '72 hours');
ALTER TABLE produtos ADD CHECK (custo >= 0 AND versao > 0 AND btrim(nome) <> '');

-- Papel de grupo: não admite login e não possui as tabelas.
DO $$
BEGIN
  IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname='lucra_app') THEN
    CREATE ROLE lucra_app NOLOGIN NOBYPASSRLS;
  END IF;
END $$;
GRANT USAGE ON SCHEMA public TO lucra_app;
GRANT SELECT ON membros_negocio, negocios, periodos_experimentais TO lucra_app;
GRANT SELECT, INSERT, UPDATE ON produtos TO lucra_app;
GRANT SELECT, INSERT ON operacoes_sync TO lucra_app;

ALTER TABLE membros_negocio ENABLE ROW LEVEL SECURITY;
ALTER TABLE negocios ENABLE ROW LEVEL SECURITY;
ALTER TABLE periodos_experimentais ENABLE ROW LEVEL SECURITY;
ALTER TABLE produtos ENABLE ROW LEVEL SECURITY;
ALTER TABLE operacoes_sync ENABLE ROW LEVEL SECURITY;

CREATE POLICY proprio_vinculo ON membros_negocio FOR SELECT TO lucra_app USING (
  id_usuario = nullif(current_setting('app.usuario',true),'')::uuid AND
  id_negocio = nullif(current_setting('app.negocio',true),'')::uuid
);
CREATE POLICY proprio_teste ON periodos_experimentais FOR SELECT TO lucra_app USING (
  id_usuario = nullif(current_setting('app.usuario',true),'')::uuid
);
CREATE POLICY negocio_atual ON negocios FOR SELECT TO lucra_app USING (
  id IN (SELECT id_negocio FROM membros_negocio)
);
CREATE POLICY consulta_produtos ON produtos FOR SELECT TO lucra_app USING (
  id_negocio IN (SELECT id_negocio FROM membros_negocio)
);
CREATE POLICY escrita_produtos ON produtos FOR ALL TO lucra_app USING (
  id_negocio IN (SELECT id_negocio FROM membros_negocio WHERE papel IN ('proprietario','colaborador'))
);
CREATE POLICY sincronizacao ON operacoes_sync FOR ALL TO lucra_app USING (
  id_negocio IN (SELECT id_negocio FROM membros_negocio WHERE papel IN ('proprietario','colaborador'))
);
COMMIT;
