import type { BotaoData, GuiaData } from "@/utils/db";
import type { IconColorPalette } from "@/constants";

export interface BotoesGridProps {
  activeGuia: GuiaData | undefined;
  activeColors: IconColorPalette;
  modoEdicao: boolean;
  activeBotaoId: string | null;
  imageLoadErrors: Record<string, boolean>;
  onPlay: (botao: BotaoData) => void;
  onDelete: (botaoId: string, e: React.MouseEvent) => void;
  onImageError: (botaoId: string) => void;
  onKeyDown: (
    e: React.KeyboardEvent,
    index: number,
    totalButtons: number,
  ) => void;
  onAddBotao: () => void;
}
