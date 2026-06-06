"use client";

import { useCallback } from "react";
import { getColorsByIcon } from "@/constants";
import { useCaaApp } from "@/hooks/use-caa-app";
import { focusAdjacentCard } from "@/utils/grid-keyboard";
import {
  CaaHeader,
  GuiaTabs,
  EmptyGuiasState,
  BotoesGrid,
  NovaGuiaModal,
  NovoBotaoModal,
} from "@/components";
import type { CaaAppProps } from "./types";

export default function CAAApp({ initialGuias }: CaaAppProps) {
  const {
    guias,
    activeGuiaId,
    setActiveGuiaId,
    activeGuia,
    modoEdicao,
    setModoEdicao,
    activeBotaoId,
    imageLoadErrors,
    setImageLoadErrors,
    modalNovaGuiaOpen,
    setModalNovaGuiaOpen,
    novaGuiaNome,
    setNovaGuiaNome,
    novaGuiaIcone,
    setNovaGuiaIcone,
    modalNovoBotaoOpen,
    setModalNovoBotaoOpen,
    novoBotaoTexto,
    setNovoBotaoTexto,
    imagePreview,
    isSubmittingBotao,
    submissionProgress,
    submissionError,
    tocarAudio,
    handleCriarGuia,
    handleExcluirGuia,
    handleCriarBotao,
    handleExcluirBotao,
    handleFileChange,
    clearNovoBotaoImage,
    closeNovoBotaoModal,
  } = useCaaApp({ initialGuias });

  const activeColors = getColorsByIcon(activeGuia?.icone ?? "Default");
  const isEmptyGuias = guias.length === 0;
  const hasGuias = guias.length > 0;

  const handleImageError = useCallback(
    (botaoId: string) => {
      setImageLoadErrors((prev) => ({ ...prev, [botaoId]: true }));
    },
    [setImageLoadErrors],
  );

  return (
    <div className="flex-1 flex flex-col w-full min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      <CaaHeader
        modoEdicao={modoEdicao}
        onToggleModoEdicao={() => setModoEdicao(!modoEdicao)}
      />

      <GuiaTabs
        guias={guias}
        activeGuiaId={activeGuiaId}
        modoEdicao={modoEdicao}
        onSelectGuia={setActiveGuiaId}
        onAddGuia={() => setModalNovaGuiaOpen(true)}
        onDeleteGuia={handleExcluirGuia}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8 flex flex-col justify-center">
        {isEmptyGuias && (
          <EmptyGuiasState
            onCreateFirstGuia={() => setModalNovaGuiaOpen(true)}
          />
        )}
        {hasGuias && (
          <BotoesGrid
            activeGuia={activeGuia}
            activeColors={activeColors}
            modoEdicao={modoEdicao}
            activeBotaoId={activeBotaoId}
            imageLoadErrors={imageLoadErrors}
            onPlay={tocarAudio}
            onDelete={handleExcluirBotao}
            onImageError={handleImageError}
            onKeyDown={focusAdjacentCard}
            onAddBotao={() => setModalNovoBotaoOpen(true)}
          />
        )}
      </main>

      <NovaGuiaModal
        isOpen={modalNovaGuiaOpen}
        nome={novaGuiaNome}
        icone={novaGuiaIcone}
        onClose={() => setModalNovaGuiaOpen(false)}
        onNomeChange={setNovaGuiaNome}
        onIconeChange={setNovaGuiaIcone}
        onSubmit={handleCriarGuia}
      />

      <NovoBotaoModal
        isOpen={modalNovoBotaoOpen}
        texto={novoBotaoTexto}
        imagePreview={imagePreview}
        isSubmitting={isSubmittingBotao}
        submissionProgress={submissionProgress}
        submissionError={submissionError}
        onClose={closeNovoBotaoModal}
        onCancel={closeNovoBotaoModal}
        onTextoChange={setNovoBotaoTexto}
        onFileChange={handleFileChange}
        onClearImage={clearNovoBotaoImage}
        onSubmit={handleCriarBotao}
      />
    </div>
  );
}
