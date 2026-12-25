-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateTable
CREATE TABLE "usuarios" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "email" VARCHAR(254) NOT NULL,
    "senha_hash" TEXT,
    "criado_em" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "usuarios_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "negocios" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "nome" VARCHAR(150) NOT NULL,
    "criado_em" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "negocios_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "membros_negocio" (
    "id_negocio" UUID NOT NULL,
    "id_usuario" UUID NOT NULL,
    "papel" TEXT NOT NULL,

    CONSTRAINT "membros_negocio_pkey" PRIMARY KEY ("id_negocio","id_usuario")
);

-- CreateTable
CREATE TABLE "periodos_experimentais" (
    "id_usuario" UUID NOT NULL,
    "inicio" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "fim" TIMESTAMPTZ(3) NOT NULL DEFAULT (now() + interval '72 hours'),

    CONSTRAINT "periodos_experimentais_pkey" PRIMARY KEY ("id_usuario")
);

-- CreateTable
CREATE TABLE "produtos" (
    "id" UUID NOT NULL,
    "id_negocio" UUID NOT NULL,
    "nome" VARCHAR(200) NOT NULL,
    "custo" DECIMAL(18,6) NOT NULL,
    "versao" INTEGER NOT NULL DEFAULT 1,
    "atualizado_em" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "excluido_em" TIMESTAMPTZ(3),

    CONSTRAINT "produtos_pkey" PRIMARY KEY ("id_negocio","id")
);

-- CreateTable
CREATE TABLE "operacoes_sync" (
    "id_negocio" UUID NOT NULL,
    "id_operacao" UUID NOT NULL,
    "resumo_requisicao" TEXT NOT NULL,
    "resultado" JSONB NOT NULL,
    "criado_em" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "operacoes_sync_pkey" PRIMARY KEY ("id_negocio","id_operacao")
);

-- CreateIndex
CREATE UNIQUE INDEX "usuarios_email_key" ON "usuarios"("email");

-- CreateIndex
CREATE INDEX "membros_negocio_id_usuario_idx" ON "membros_negocio"("id_usuario");

-- CreateIndex
CREATE INDEX "produtos_id_negocio_atualizado_em_id_idx" ON "produtos"("id_negocio", "atualizado_em", "id");

-- AddForeignKey
ALTER TABLE "membros_negocio" ADD CONSTRAINT "membros_negocio_id_negocio_fkey" FOREIGN KEY ("id_negocio") REFERENCES "negocios"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "membros_negocio" ADD CONSTRAINT "membros_negocio_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuarios"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "periodos_experimentais" ADD CONSTRAINT "periodos_experimentais_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuarios"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "produtos" ADD CONSTRAINT "produtos_id_negocio_fkey" FOREIGN KEY ("id_negocio") REFERENCES "negocios"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "operacoes_sync" ADD CONSTRAINT "operacoes_sync_id_negocio_fkey" FOREIGN KEY ("id_negocio") REFERENCES "negocios"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
