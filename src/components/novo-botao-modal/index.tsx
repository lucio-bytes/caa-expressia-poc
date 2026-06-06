import {
  AlertCircle,
  Loader2,
  Sparkles,
  Trash2,
  Volume2,
  X,
} from "lucide-react";
import type { NovoBotaoModalProps } from "./types";

export function NovoBotaoModal({
  isOpen,
  texto,
  imagePreview,
  isSubmitting,
  submissionProgress,
  submissionError,
  onClose,
  onCancel,
  onTextoChange,
  onFileChange,
  onClearImage,
  onSubmit,
}: NovoBotaoModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 dark:bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-botao-title"
        className="bg-white dark:bg-slate-850 rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-800 transform scale-100 transition-all"
      >
        <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900/60">
          <h3
            id="modal-botao-title"
            className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2"
          >
            <Volume2 className="h-5 w-5 text-blue-500" />
            <span>Adicionar Botão de Fala</span>
          </h3>
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 cursor-pointer disabled:opacity-50"
            aria-label="Fechar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={onSubmit} className="p-6 flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              Foto ou Símbolo do Botão
            </span>

            <div className="relative border-2 border-dashed border-slate-350 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-700 rounded-2xl overflow-hidden aspect-video flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-900 transition-all">
              {imagePreview ? (
                <>
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                  {!isSubmitting && (
                    <button
                      type="button"
                      onClick={onClearImage}
                      className="absolute bottom-2 right-2 bg-red-500 hover:bg-red-600 text-white p-2 rounded-xl shadow-md cursor-pointer hover:scale-105 active:scale-95 transition-all"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </>
              ) : (
                <label className="w-full h-full flex flex-col items-center justify-center gap-2 cursor-pointer p-4">
                  <div className="p-3 bg-white dark:bg-slate-800 text-slate-400 rounded-xl shadow-sm border border-slate-200/50 dark:border-slate-700">
                    <Sparkles className="h-5 w-5 text-blue-500" />
                  </div>
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                    Escolha uma Imagem
                  </span>
                  <span className="text-[10px] text-slate-400 dark:text-slate-500 text-center">
                    JPG, PNG (será comprimida para WebP automaticamente)
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={onFileChange}
                    className="hidden"
                    required
                  />
                </label>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="botao-texto"
              className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider"
            >
              Frase de Fala (Text-To-Speech)
            </label>
            <input
              type="text"
              id="botao-texto"
              placeholder="Ex: Quero água, Estou feliz, Vamos brincar"
              required
              value={texto}
              onChange={(e) => onTextoChange(e.target.value)}
              disabled={isSubmitting}
              className="px-4 py-3 rounded-xl border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-white focus:border-blue-500 dark:focus:border-blue-600 focus:outline-none transition-all text-sm disabled:opacity-60"
            />
          </div>

          {isSubmitting && (
            <div className="bg-blue-50 dark:bg-blue-950/30 p-4 rounded-xl border border-blue-100 dark:border-blue-900 flex items-center gap-3">
              <Loader2 className="h-5 w-5 text-blue-500 animate-spin flex-shrink-0" />
              <span className="text-xs font-bold text-blue-600 dark:text-blue-400">
                {submissionProgress}
              </span>
            </div>
          )}

          {submissionError && (
            <div className="bg-red-50 dark:bg-red-950/30 p-4 rounded-xl border border-red-100 dark:border-red-900/50 flex items-center gap-2.5 text-red-700 dark:text-red-400 text-xs font-bold">
              <AlertCircle className="h-5 w-5 flex-shrink-0" />
              <span>{submissionError}</span>
            </div>
          )}

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onCancel}
              disabled={isSubmitting}
              className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 font-bold hover:bg-slate-50 dark:hover:bg-slate-900 transition-all text-sm cursor-pointer disabled:opacity-50"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold shadow-md shadow-blue-500/10 transition-all text-sm cursor-pointer flex items-center gap-2"
            >
              {isSubmitting ? "Criando..." : "Criar Botão"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
