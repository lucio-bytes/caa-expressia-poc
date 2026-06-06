import { Plus, Trash2 } from "lucide-react";
import { getColorsByIcon } from "@/constants";
import { IconeDinamico } from "@/components/icone-dinamico";
import type { GuiaTabsProps } from "./types";

export function GuiaTabs({
  guias,
  activeGuiaId,
  modoEdicao,
  onSelectGuia,
  onAddGuia,
  onDeleteGuia,
}: GuiaTabsProps) {
  const activeGuia = guias.find((guia) => guia.id === activeGuiaId);

  return (
    <section
      className="px-6 py-4 bg-white/40 dark:bg-slate-900/40 border-b border-slate-200/60 dark:border-slate-800/60"
      aria-label="Abas de categorias"
    >
      <div className="flex items-center justify-between gap-4 max-w-7xl mx-auto">
        <div className="flex-1 flex gap-2 overflow-x-auto hide-scrollbar py-1">
          {guias.map((guia) => {
            const isActive = guia.id === activeGuiaId;
            const gColors = getColorsByIcon(guia.icone);

            return (
              <button
                key={guia.id}
                type="button"
                onClick={() => onSelectGuia(guia.id)}
                aria-selected={isActive}
                role="tab"
                className={`flex items-center gap-2.5 px-6 py-3.5 rounded-2xl text-base font-bold transition-all duration-300 whitespace-nowrap border-2 transform active:scale-95 cursor-pointer ${
                  isActive
                    ? `${gColors.bg} ${gColors.border} ${gColors.text} shadow-md scale-105`
                    : "bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-800 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-50/50"
                }`}
              >
                <IconeDinamico name={guia.icone} className="h-5 w-5" />
                <span>{guia.nome}</span>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                    isActive
                      ? gColors.badge
                      : "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {guia.botoes.length}
                </span>
              </button>
            );
          })}

          {modoEdicao && (
            <button
              type="button"
              onClick={onAddGuia}
              className="flex items-center gap-2 px-5 py-3 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 text-slate-500 hover:text-blue-600 hover:border-blue-300 dark:hover:text-blue-400 dark:hover:border-blue-800 transition-all font-semibold text-sm cursor-pointer whitespace-nowrap"
              title="Criar nova categoria de fala"
            >
              <Plus className="h-4 w-4" />
              <span>Nova Aba</span>
            </button>
          )}
        </div>

        {modoEdicao && activeGuia && (
          <button
            type="button"
            onClick={() => onDeleteGuia(activeGuia.id)}
            className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl border border-red-200 dark:border-red-950 text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-all text-xs font-bold cursor-pointer"
            title="Excluir aba inteira"
          >
            <Trash2 className="h-4 w-4" />
            <span className="hidden md:inline">Excluir Aba</span>
          </button>
        )}
      </div>
    </section>
  );
}
