import { MAX_BOTOES_POR_ABA } from "@/constants";
import { IconeDinamico } from "@/components/icone-dinamico";
import { BotaoCard } from "@/components/botao-card";
import { EmptyBotoesState } from "@/components/empty-botoes-state";
import { AddBotaoSlot } from "@/components/add-botao-slot";
import type { BotoesGridProps } from "./types";

export function BotoesGrid({
  activeGuia,
  activeColors,
  modoEdicao,
  activeBotaoId,
  imageLoadErrors,
  onPlay,
  onDelete,
  onImageError,
  onKeyDown,
  onAddBotao,
}: BotoesGridProps) {
  const botoesAtuais = activeGuia?.botoes ?? [];
  const slotsRestantes = MAX_BOTOES_POR_ABA - botoesAtuais.length;

  return (
    <div className="flex-1 flex flex-col">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span
            className={`p-2 rounded-xl ${activeColors.bg} ${activeColors.text}`}
          >
            {activeGuia && (
              <IconeDinamico name={activeGuia.icone} className="h-6 w-6" />
            )}
          </span>
          <h2 className="text-lg font-bold text-slate-700 dark:text-slate-300">
            {activeGuia ? activeGuia.nome : "Selecione uma aba"}
          </h2>
        </div>
        <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider">
          Limite por aba: {botoesAtuais.length}/{MAX_BOTOES_POR_ABA} slots
        </p>
      </div>

      {botoesAtuais.length === 0 && !modoEdicao ? (
        <EmptyBotoesState />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {botoesAtuais.map((botao, index) => (
            <BotaoCard
              key={botao.id}
              botao={botao}
              index={index}
              totalButtons={botoesAtuais.length}
              isSpeaking={activeBotaoId === botao.id}
              hasImageError={Boolean(imageLoadErrors[botao.id])}
              modoEdicao={modoEdicao}
              activeColors={activeColors}
              onPlay={onPlay}
              onDelete={onDelete}
              onImageError={onImageError}
              onKeyDown={onKeyDown}
            />
          ))}

          {modoEdicao &&
            Array.from({ length: slotsRestantes }).map((_, i) => (
              <AddBotaoSlot key={`empty-${i}`} onClick={onAddBotao} />
            ))}
        </div>
      )}
    </div>
  );
}
