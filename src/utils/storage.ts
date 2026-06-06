import { uploadToStorage, hasSupabaseConfig } from './supabase-storage';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Faz upload de um arquivo para o Supabase Storage (se configurado) ou
 * salva localmente no diretório 'public/uploads' (fallback).
 * 
 * @param folder O tipo de arquivo: 'imagens' ou 'audios'
 * @param fileName O nome do arquivo a ser criado
 * @param buffer O buffer contendo os dados do arquivo
 * @param contentType O tipo MIME do arquivo (ex: 'image/webp', 'audio/mpeg')
 * @returns A URL pública para acessar o arquivo
 */
export async function uploadFile(
  folder: 'imagens' | 'audios',
  fileName: string,
  buffer: Buffer,
  contentType: string
): Promise<string> {
  if (hasSupabaseConfig) {
    try {
      console.log(`[Storage] Iniciando upload para Supabase no bucket "${folder}": ${fileName}`);
      const publicUrl = await uploadToStorage(folder, fileName, buffer, contentType);
      return publicUrl;
    } catch (error) {
      console.error('[Storage] Erro ao fazer upload para o Supabase. Utilizando fallback local:', error);
    }
  }

  // Fallback: Armazenamento local na pasta public/uploads do Next.js
  console.log(`[Storage] Gravando arquivo localmente (fallback): /uploads/${folder}/${fileName}`);
  
  const uploadsDir = path.join(process.cwd(), 'public', 'uploads', folder);
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }

  const filePath = path.join(uploadsDir, fileName);
  fs.writeFileSync(filePath, buffer);

  // Retorna a rota estática pública do Next.js
  return `/uploads/${folder}/${fileName}`;
}
