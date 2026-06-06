import type { BotaoData } from "@/utils/db";
import type { IconColorPalette } from "@/constants";

export interface BotaoCardProps {
  botao: BotaoData;
  index: number;
  totalButtons: number;
  isSpeaking: boolean;
  hasImageError: boolean;
  modoEdicao: boolean;
  activeColors: IconColorPalette;
  onPlay: (botao: BotaoData) => void;
  onDelete: (botaoId: string, e: React.MouseEvent) => void;
  onImageError: (botaoId: string) => void;
  onKeyDown: (
    e: React.KeyboardEvent,
    index: number,
    totalButtons: number,
  ) => void;
}
