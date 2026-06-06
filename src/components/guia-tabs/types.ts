import type { GuiaData } from "@/utils/db";

export interface GuiaTabsProps {
  guias: GuiaData[];
  activeGuiaId: string;
  modoEdicao: boolean;
  onSelectGuia: (guiaId: string) => void;
  onAddGuia: () => void;
  onDeleteGuia: (guiaId: string) => void;
}
