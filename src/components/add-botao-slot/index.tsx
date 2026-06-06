import { Plus } from "lucide-react";
import type { AddBotaoSlotProps } from "./types";

export function AddBotaoSlot({ onClick }: AddBotaoSlotProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex flex-col items-center justify-center bg-white dark:bg-slate-850 border-3 border-dashed border-slate-300 dark:border-slate-800 rounded-3xl shadow-sm hover:border-blue-400 hover:bg-slate-50/50 dark:hover:bg-slate-800/40 hover:shadow-md transition-all duration-300 aspect-square transform active:scale-98 cursor-pointer group focus:outline-none"
      title="Adicionar novo botão de fala neste slot"
    >
      <div className="bg-slate-100 dark:bg-slate-800 text-slate-400 group-hover:text-blue-500 group-hover:bg-blue-50 dark:group-hover:bg-blue-950/30 p-4 rounded-2xl transition-all mb-2.5">
        <Plus className="h-6 w-6" />
      </div>
      <span className="text-xs font-bold text-slate-400 group-hover:text-blue-500 transition-colors">
        Adicionar Botão
      </span>
    </button>
  );
}
