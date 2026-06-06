"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import type { BotaoData, GuiaData } from "@/utils/db";
import {
  createGuiaAction,
  deleteGuiaAction,
  createBotaoAction,
  deleteBotaoAction,
  getGuiasAction,
} from "@/app/actions";
import { optimizeImageToWebP } from "@/utils/image-optimizer";
import type { UseCaaAppOptions, UseCaaAppReturn } from "./types";

export function useCaaApp({ initialGuias }: UseCaaAppOptions): UseCaaAppReturn {
  const [guias, setGuias] = useState<GuiaData[]>(initialGuias);
  const [activeGuiaId, setActiveGuiaId] = useState<string>(
    initialGuias.length > 0 ? initialGuias[0].id : "",
  );
  const [modoEdicao, setModoEdicao] = useState(false);
  const [activeBotaoId, setActiveBotaoId] = useState<string | null>(null);

  const [modalNovaGuiaOpen, setModalNovaGuiaOpen] = useState(false);
  const [novaGuiaNome, setNovaGuiaNome] = useState("");
  const [novaGuiaIcone, setNovaGuiaIcone] = useState("Smile");

  const [modalNovoBotaoOpen, setModalNovoBotaoOpen] = useState(false);
  const [novoBotaoTexto, setNovoBotaoTexto] = useState("");
  const [novoBotaoImagem, setNovoBotaoImagem] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isSubmittingBotao, setIsSubmittingBotao] = useState(false);
  const [submissionProgress, setSubmissionProgress] = useState("");
  const [submissionError, setSubmissionError] = useState<string | null>(null);

  const [imageLoadErrors, setImageLoadErrors] = useState<
    Record<string, boolean>
  >({});

  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio();
    audioRef.current.onended = () => {
      setActiveBotaoId(null);
    };

    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, []);

  const activeGuia = guias.find((g) => g.id === activeGuiaId);

  const recarregarDados = useCallback(async () => {
    try {
      const dados = await getGuiasAction();
      setGuias(dados);
      setActiveGuiaId((currentId) => {
        if (
          dados.length > 0 &&
          (!currentId || !dados.find((g) => g.id === currentId))
        ) {
          return dados[0].id;
        }
        return currentId;
      });
    } catch (error) {
      console.error("Erro ao atualizar dados:", error);
    }
  }, []);

  const tocarAudio = useCallback((botao: BotaoData) => {
    if (!audioRef.current) return;

    audioRef.current.pause();
    setActiveBotaoId(botao.id);
    audioRef.current.src = botao.url_audio;
    audioRef.current.load();

    audioRef.current.play().catch(() => {
      setTimeout(() => {
        setActiveBotaoId(null);
      }, 1000);
    });
  }, []);

  const handleCriarGuia = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!novaGuiaNome.trim()) return;

      try {
        const nova = await createGuiaAction(novaGuiaNome, novaGuiaIcone);
        setNovaGuiaNome("");
        setModalNovaGuiaOpen(false);
        await recarregarDados();
        setActiveGuiaId(nova.id);
      } catch (error) {
        console.error(error);
      }
    },
    [novaGuiaNome, novaGuiaIcone, recarregarDados],
  );

  const handleExcluirGuia = useCallback(
    async (guiaId: string) => {
      if (
        !confirm(
          "Tem certeza de que deseja excluir esta aba e todos os seus botões?",
        )
      ) {
        return;
      }

      try {
        await deleteGuiaAction(guiaId);
        await recarregarDados();
      } catch (error) {
        console.error(error);
      }
    },
    [recarregarDados],
  );

  const clearNovoBotaoImage = useCallback(() => {
    setNovoBotaoImagem(null);
    setImagePreview(null);
  }, []);

  const resetNovoBotaoModal = useCallback(() => {
    setNovoBotaoTexto("");
    clearNovoBotaoImage();
    setSubmissionError(null);
  }, [clearNovoBotaoImage]);

  const closeNovoBotaoModal = useCallback(() => {
    if (isSubmittingBotao) return;
    setModalNovoBotaoOpen(false);
    resetNovoBotaoModal();
  }, [isSubmittingBotao, resetNovoBotaoModal]);

  const handleCriarBotao = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!activeGuiaId || !novoBotaoTexto.trim() || !novoBotaoImagem) return;

      setIsSubmittingBotao(true);
      setSubmissionError(null);

      try {
        setSubmissionProgress("Otimizando imagem (comprimindo para WebP)...");
        const webpBlob = await optimizeImageToWebP(novoBotaoImagem, 512, 0.85);

        setSubmissionProgress("Gerando áudio TTS e fazendo uploads...");
        const formData = new FormData();
        formData.append("imagem", webpBlob, "image.webp");

        await createBotaoAction(activeGuiaId, novoBotaoTexto.trim(), formData);

        resetNovoBotaoModal();
        setModalNovoBotaoOpen(false);
        await recarregarDados();
      } catch (error) {
        const message =
          error instanceof Error
            ? error.message
            : "Ocorreu um erro ao criar o botão.";
        console.error(error);
        setSubmissionError(message);
      } finally {
        setIsSubmittingBotao(false);
        setSubmissionProgress("");
      }
    },
    [
      activeGuiaId,
      novoBotaoTexto,
      novoBotaoImagem,
      recarregarDados,
      resetNovoBotaoModal,
    ],
  );

  const handleExcluirBotao = useCallback(
    async (botaoId: string, e: React.MouseEvent) => {
      e.stopPropagation();
      if (!confirm("Deseja excluir este botão de fala?")) return;

      try {
        await deleteBotaoAction(botaoId);
        await recarregarDados();
      } catch (error) {
        console.error(error);
      }
    },
    [recarregarDados],
  );

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;

      setNovoBotaoImagem(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    },
    [],
  );

  return {
    guias,
    activeGuiaId,
    setActiveGuiaId,
    activeGuia,
    modoEdicao,
    setModoEdicao,
    activeBotaoId,
    imageLoadErrors,
    setImageLoadErrors,
    modalNovaGuiaOpen,
    setModalNovaGuiaOpen,
    novaGuiaNome,
    setNovaGuiaNome,
    novaGuiaIcone,
    setNovaGuiaIcone,
    modalNovoBotaoOpen,
    setModalNovoBotaoOpen,
    novoBotaoTexto,
    setNovoBotaoTexto,
    novoBotaoImagem,
    imagePreview,
    isSubmittingBotao,
    submissionProgress,
    submissionError,
    tocarAudio,
    handleCriarGuia,
    handleExcluirGuia,
    handleCriarBotao,
    handleExcluirBotao,
    handleFileChange,
    resetNovoBotaoModal,
    clearNovoBotaoImage,
    closeNovoBotaoModal,
  };
}
