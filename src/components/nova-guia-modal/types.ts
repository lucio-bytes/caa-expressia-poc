export interface NovaGuiaModalProps {
  isOpen: boolean;
  nome: string;
  icone: string;
  onClose: () => void;
  onNomeChange: (nome: string) => void;
  onIconeChange: (icone: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}
