'use server';

import { getGuiasCompleto, addGuia, deleteGuia, addBotao, deleteBotao, GuiaData } from '../utils/db';
import { uploadFile } from '../utils/storage';
import { generateTTS } from '../utils/audio-server';
import { revalidatePath } from 'next/cache';

/**
 * Action para buscar todas as guias completas com botões ordenados.
 */
export async function getGuiasAction(): Promise<GuiaData[]> {
  return await getGuiasCompleto();
}

/**
 * Action para criar uma nova Guia (aba).
 */
export async function createGuiaAction(nome: string, icone: string) {
  if (!nome || !nome.trim()) {
    throw new Error('O nome da guia é obrigatório.');
  }
  
  const novaGuia = await addGuia(nome.trim(), icone || 'Smile');
  revalidatePath('/');
  return novaGuia;
}

/**
 * Action para excluir uma Guia e todos os seus botões.
 */
export async function deleteGuiaAction(guiaId: string) {
  if (!guiaId) {
    throw new Error('ID da guia inválido.');
  }

  await deleteGuia(guiaId);
  revalidatePath('/');
}

/**
 * Action para criar um novo botão dentro de uma Guia.
 * Recebe o FormData contendo 'imagem' (File), 'texto' (string) e o 'guiaId' (string).
 */
export async function createBotaoAction(guiaId: string, texto: string, formData: FormData) {
  if (!guiaId) throw new Error('ID da guia é obrigatório.');
  if (!texto || !texto.trim()) throw new Error('O texto do botão é obrigatório.');
  
  const imagemFile = formData.get('imagem') as File;
  if (!imagemFile || imagemFile.size === 0) {
    throw new Error('A imagem do botão é obrigatória.');
  }

  console.log(`[Action] Criando botão para guia "${guiaId}" com o texto "${texto}"`);

  // 1. Converter o arquivo de imagem para Buffer para upload
  const imgArrayBuffer = await imagemFile.arrayBuffer();
  const imgBuffer = Buffer.from(imgArrayBuffer);
  
  // Nome único em WebP
  const imgFileName = `img-${Date.now()}-${Math.random().toString(36).substring(2, 8)}.webp`;
  
  // 2. Fazer upload da imagem otimizada para o storage
  const urlImagem = await uploadFile('imagens', imgFileName, imgBuffer, 'image/webp');
  console.log(`[Action] Imagem carregada com sucesso: ${urlImagem}`);

  // 3. Sintetizar a voz via ElevenLabs (ou fallback local) para o texto
  const elevenLabsKey = process.env.ELEVENLABS_API_KEY;
  const voiceId = process.env.ELEVENLABS_VOICE_ID || '21m00Tcm4TlvDq8ikWAM';
  
  const ttsResult = await generateTTS(texto.trim(), elevenLabsKey, voiceId);
  
  // Nome único com a extensão correspondente (.mp3 ou .wav)
  const ext = ttsResult.contentType === 'audio/mpeg' ? 'mp3' : 'wav';
  const audioFileName = `audio-${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${ext}`;
  
  // 4. Fazer upload do áudio para o storage
  const urlAudio = await uploadFile('audios', audioFileName, ttsResult.buffer, ttsResult.contentType);
  console.log(`[Action] Áudio gerado e carregado com sucesso: ${urlAudio}`);

  // 5. Gravar no banco de dados (Prisma/Fallback JSON)
  const novoBotao = await addBotao(guiaId, texto.trim(), urlImagem, urlAudio);
  console.log(`[Action] Botão criado com sucesso no banco ID: ${novoBotao.id}`);

  // 6. Invalidar cache da página home para atualizar os dados no front-end
  revalidatePath('/');

  return novoBotao;
}

/**
 * Action para excluir um Botão.
 */
export async function deleteBotaoAction(botaoId: string) {
  if (!botaoId) {
    throw new Error('ID do botão inválido.');
  }

  await deleteBotao(botaoId);
  revalidatePath('/');
}
