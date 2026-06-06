import { VolumeX } from "lucide-react";

export function EmptyBotoesState() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center p-12 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm min-h-[300px]">
      <VolumeX className="h-10 w-10 text-slate-300 dark:text-slate-600 mb-4" />
      <h3 className="font-bold text-slate-700 dark:text-slate-300">
        Nenhum botão nesta categoria
      </h3>
      <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 max-w-xs">
        Ative o Modo de Edição no topo para adicionar novos botões de fala
        aqui.
      </p>
    </div>
  );
}
