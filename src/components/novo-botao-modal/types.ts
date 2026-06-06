export interface NovoBotaoModalProps {
  isOpen: boolean;
  texto: string;
  imagePreview: string | null;
  isSubmitting: boolean;
  submissionProgress: string;
  submissionError: string | null;
  onClose: () => void;
  onCancel: () => void;
  onTextoChange: (texto: string) => void;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onClearImage: () => void;
  onSubmit: (e: React.FormEvent) => void;
}
