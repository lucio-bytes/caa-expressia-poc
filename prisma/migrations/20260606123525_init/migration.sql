-- CreateTable
CREATE TABLE "guias" (
    "id" UUID NOT NULL,
    "nome" TEXT NOT NULL,
    "icone" TEXT NOT NULL,
    "ordem" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "guias_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "botoes" (
    "id" UUID NOT NULL,
    "guia_id" UUID NOT NULL,
    "texto" TEXT NOT NULL,
    "url_imagem" TEXT NOT NULL,
    "url_audio" TEXT NOT NULL,
    "ordem" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "botoes_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "botoes" ADD CONSTRAINT "botoes_guia_id_fkey" FOREIGN KEY ("guia_id") REFERENCES "guias"("id") ON DELETE CASCADE ON UPDATE CASCADE;
