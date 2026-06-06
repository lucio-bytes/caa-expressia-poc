import type { BotaoData, GuiaData } from "@/utils/db";

export interface UseCaaAppOptions {
  initialGuias: GuiaData[];
}

export interface UseCaaAppReturn {
  guias: GuiaData[];
  activeGuiaId: string;
  setActiveGuiaId: (id: string) => void;
  activeGuia: GuiaData | undefined;
  modoEdicao: boolean;
  setModoEdicao: (value: boolean) => void;
  activeBotaoId: string | null;
  imageLoadErrors: Record<string, boolean>;
  setImageLoadErrors: React.Dispatch<
    React.SetStateAction<Record<string, boolean>>
  >;
  modalNovaGuiaOpen: boolean;
  setModalNovaGuiaOpen: (open: boolean) => void;
  novaGuiaNome: string;
  setNovaGuiaNome: (nome: string) => void;
  novaGuiaIcone: string;
  setNovaGuiaIcone: (icone: string) => void;
  modalNovoBotaoOpen: boolean;
  setModalNovoBotaoOpen: (open: boolean) => void;
  novoBotaoTexto: string;
  setNovoBotaoTexto: (texto: string) => void;
  novoBotaoImagem: File | null;
  imagePreview: string | null;
  isSubmittingBotao: boolean;
  submissionProgress: string;
  submissionError: string | null;
  tocarAudio: (botao: BotaoData) => void;
  handleCriarGuia: (e: React.FormEvent) => Promise<void>;
  handleExcluirGuia: (guiaId: string) => Promise<void>;
  handleCriarBotao: (e: React.FormEvent) => Promise<void>;
  handleExcluirBotao: (botaoId: string, e: React.MouseEvent) => Promise<void>;
  handleFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  resetNovoBotaoModal: () => void;
  clearNovoBotaoImage: () => void;
  closeNovoBotaoModal: () => void;
}
