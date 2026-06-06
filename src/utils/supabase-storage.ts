import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL || 'https://placeholder-project-id.supabase.co';
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || 'placeholder-key';

// Inicializa o cliente do Supabase
export const supabase = createClient(supabaseUrl, supabaseKey);

// Verifica se as credenciais do Supabase estão configuradas
export const hasSupabaseConfig = 
  process.env.SUPABASE_URL && 
  !process.env.SUPABASE_URL.includes('placeholder-project-id') &&
  process.env.SUPABASE_SERVICE_ROLE_KEY && 
  process.env.SUPABASE_SERVICE_ROLE_KEY !== 'placeholder-key';

/**
 * Faz upload de um buffer de arquivo para o Storage do Supabase e retorna sua URL pública.
 */
export async function uploadToStorage(
  bucketName: 'imagens' | 'audios',
  filePath: string,
  fileBuffer: Buffer,
  contentType: string
): Promise<string> {
  if (!hasSupabaseConfig) {
    throw new Error('Supabase Storage não está configurado.');
  }

  const { error } = await supabase.storage
    .from(bucketName)
    .upload(filePath, fileBuffer, {
      contentType,
      upsert: true
    });

  if (error) {
    throw new Error(`Falha no upload para o Supabase: ${error.message}`);
  }

  const { data } = supabase.storage.from(bucketName).getPublicUrl(filePath);
  return data.publicUrl;
}
