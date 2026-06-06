import { Eye, Settings, Volume2 } from "lucide-react";
import type { CaaHeaderProps } from "./types";

export function CaaHeader({ modoEdicao, onToggleModoEdicao }: CaaHeaderProps) {
  return (
    <header className="sticky top-0 z-10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="bg-blue-600 dark:bg-blue-500 p-2.5 rounded-2xl text-white shadow-lg shadow-blue-500/20">
          <Volume2 className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-800 dark:text-white flex items-center gap-2">
            Fale Fácil CAA{" "}
            <span className="text-xs bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-400 font-semibold px-2 py-0.5 rounded-full">
              Tecnologia Assistiva
            </span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Comunicação Alternativa e Ampliada para crianças
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onToggleModoEdicao}
          aria-pressed={modoEdicao}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold shadow-md transition-all duration-300 transform active:scale-95 cursor-pointer ${
            modoEdicao
              ? "bg-amber-500 hover:bg-amber-600 text-white shadow-amber-500/20"
              : "bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
          }`}
        >
          {modoEdicao ? (
            <>
              <Settings className="h-4 w-4 animate-spin-slow" />
              <span>Modo de Edição</span>
            </>
          ) : (
            <>
              <Eye className="h-4 w-4" />
              <span>Modo de Uso</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
}
