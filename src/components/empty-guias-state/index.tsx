import { BookOpen, Plus } from "lucide-react";
import type { EmptyGuiasStateProps } from "./types";

export function EmptyGuiasState({ onCreateFirstGuia }: EmptyGuiasStateProps) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center p-12 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm max-w-lg mx-auto">
      <div className="bg-blue-100 dark:bg-blue-950/40 p-4 rounded-full text-blue-500 mb-6">
        <BookOpen className="h-12 w-12" />
      </div>
      <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-2">
        Sem Categorias Criadas
      </h2>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
        Para começar a usar o painel assistivo, crie uma primeira aba contendo
        uma categoria de sentimentos ou objetos.
      </p>
      <button
        type="button"
        onClick={onCreateFirstGuia}
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-2xl flex items-center gap-2 shadow-md shadow-blue-500/10 cursor-pointer"
      >
        <Plus className="h-5 w-5" />
        <span>Criar Primeira Aba</span>
      </button>
    </div>
  );
}
