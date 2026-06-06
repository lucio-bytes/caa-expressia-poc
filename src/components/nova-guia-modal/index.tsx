import { BookOpen, X } from "lucide-react";
import { DISPONIVEIS_ICONS } from "@/constants";
import { IconeDinamico } from "@/components/icone-dinamico";
import type { NovaGuiaModalProps } from "./types";

export function NovaGuiaModal({
  isOpen,
  nome,
  icone,
  onClose,
  onNomeChange,
  onIconeChange,
  onSubmit,
}: NovaGuiaModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 dark:bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-guia-title"
        className="bg-white dark:bg-slate-850 rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-800 transform scale-100 transition-all"
      >
        <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900/60">
          <h3
            id="modal-guia-title"
            className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2"
          >
            <BookOpen className="h-5 w-5 text-blue-500" />
            <span>Nova Categoria (Aba)</span>
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 cursor-pointer"
            aria-label="Fechar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={onSubmit} className="p-6 flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label
              htmlFor="guia-nome"
              className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider"
            >
              Nome da Categoria
            </label>
            <input
              type="text"
              id="guia-nome"
              placeholder="Ex: Sentimentos, Alimentação, Brinquedos"
              required
              value={nome}
              onChange={(e) => onNomeChange(e.target.value)}
              className="px-4 py-3 rounded-xl border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-white focus:border-blue-500 dark:focus:border-blue-600 focus:outline-none transition-all text-sm"
            />
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              Selecione um Ícone Visual
            </span>
            <div className="grid grid-cols-5 gap-2 max-h-[160px] overflow-y-auto pr-1">
              {DISPONIVEIS_ICONS.map((ico) => {
                const isSelected = icone === ico.name;
                return (
                  <button
                    key={ico.name}
                    type="button"
                    onClick={() => onIconeChange(ico.name)}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all cursor-pointer ${
                      isSelected
                        ? "bg-blue-50 dark:bg-blue-950 border-blue-500 text-blue-600 dark:text-blue-400"
                        : "bg-slate-50 dark:bg-slate-900 border-transparent text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-300"
                    }`}
                    title={ico.label}
                  >
                    <IconeDinamico name={ico.name} className="h-6 w-6" />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 font-bold hover:bg-slate-50 dark:hover:bg-slate-900 transition-all text-sm cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-md shadow-blue-500/10 transition-all text-sm cursor-pointer"
            >
              Adicionar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
