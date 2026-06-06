import { Trash2 } from "lucide-react";
import { CAA_CARD_BUTTON_CLASS } from "@/constants";
import { IconeDinamico } from "@/components/icone-dinamico";
import { getFallbackIconByText } from "@/utils/fallback-icon";
import type { BotaoCardProps } from "./types";

export function BotaoCard({
  botao,
  index,
  totalButtons,
  isSpeaking,
  hasImageError,
  modoEdicao,
  activeColors,
  onPlay,
  onDelete,
  onImageError,
  onKeyDown,
}: BotaoCardProps) {
  return (
    <div className="group relative flex flex-col aspect-square">
      <button
        type="button"
        onClick={() => onPlay(botao)}
        onKeyDown={(e) => onKeyDown(e, index, totalButtons)}
        aria-label={`Falar: ${botao.texto}`}
        title={botao.texto}
        className={`${CAA_CARD_BUTTON_CLASS} relative flex flex-col flex-1 bg-white dark:bg-slate-800 border-3 rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform active:scale-95 hover:-translate-y-1 cursor-pointer focus:outline-none ${
          isSpeaking
            ? "border-blue-500 bg-blue-50/50 dark:bg-blue-950/20 scale-98 caa-button-active"
            : "border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700"
        }`}
      >
        <div className="relative flex-1 w-full bg-slate-100 dark:bg-slate-900/60 overflow-hidden flex items-center justify-center">
          {!hasImageError ? (
            <img
              src={botao.url_imagem}
              alt=""
              onError={() => onImageError(botao.id)}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div
              className={`w-full h-full flex items-center justify-center ${activeColors.bg}`}
            >
              <IconeDinamico
                name={getFallbackIconByText(botao.texto)}
                className={`h-16 w-16 ${activeColors.text}`}
              />
            </div>
          )}

          {isSpeaking && (
            <div className="absolute inset-0 bg-blue-500/20 dark:bg-blue-950/40 backdrop-blur-[2px] flex items-center justify-center flex-col gap-2">
              <div className="flex items-end justify-center h-8">
                <span className="soundwave-bar"></span>
                <span className="soundwave-bar"></span>
                <span className="soundwave-bar"></span>
                <span className="soundwave-bar"></span>
                <span className="soundwave-bar"></span>
              </div>
              <span className="text-[10px] uppercase tracking-wider font-extrabold text-blue-700 dark:text-blue-300 bg-white/90 dark:bg-slate-900/90 px-2 py-0.5 rounded-full shadow-sm">
                Falando...
              </span>
            </div>
          )}
        </div>

        <div className="p-4 bg-white dark:bg-slate-800 border-t border-slate-100 dark:border-slate-900 flex items-center justify-center text-center">
          <span className="text-base sm:text-lg font-extrabold text-slate-850 dark:text-slate-100 leading-snug line-clamp-2">
            {botao.texto}
          </span>
        </div>
      </button>

      {modoEdicao && (
        <button
          type="button"
          onClick={(e) => onDelete(botao.id, e)}
          className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white p-2 rounded-xl shadow-lg border border-red-400 hover:scale-110 active:scale-95 transition-all cursor-pointer z-10"
          aria-label={`Excluir botão ${botao.texto}`}
          title="Excluir este botão"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
