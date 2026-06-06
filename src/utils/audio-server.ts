import { Buffer } from 'node:buffer';

/**
 * Mapeia o texto do botão para uma frequência de som específica (para que cada botão tenha um som único).
 */
export function textToFrequency(text: string): number {
  let hash = 0;
  for (let i = 0; i < text.length; i++) {
    hash = text.charCodeAt(i) + ((hash << 5) - hash);
  }
  // Retorna uma frequência harmônica entre 220Hz (Lá3) e 880Hz (Lá5)
  return 220 + Math.abs(hash % 660);
}

/**
 * Gera um arquivo WAV mono de 16-bits contendo uma onda senoidal simples no buffer.
 */
export function generateWavBeep(text: string, durationSeconds = 0.8, sampleRate = 8000): Buffer {
  const frequency = textToFrequency(text);
  const numSamples = sampleRate * durationSeconds;
  const dataSize = numSamples * 2; // 16-bit = 2 bytes por amostra
  const buffer = Buffer.alloc(44 + dataSize);

  // 1. RIFF Header
  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + dataSize, 4); // Tamanho total do arquivo menos 8 bytes
  buffer.write('WAVE', 8);

  // 2. Format Chunk
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16); // Tamanho do chunk format (16 bytes)
  buffer.writeUInt16LE(1, 20); // 1 = Uncompressed PCM
  buffer.writeUInt16LE(1, 22); // 1 = Mono
  buffer.writeUInt32LE(sampleRate, 24); // Taxa de amostragem
  buffer.writeUInt32LE(sampleRate * 2, 28); // Byte rate (sampleRate * blockAlign)
  buffer.writeUInt16LE(2, 32); // Block align (channels * bytes/sample)
  buffer.writeUInt16LE(16, 34); // Bits por amostra (16-bit)

  // 3. Data Chunk
  buffer.write('data', 36);
  buffer.writeUInt32LE(dataSize, 40);

  // 4. Gravar amostras de áudio (Onda senoidal)
  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    // Fade in e Fade out rápidos para evitar estalos (cliques de áudio)
    let envelope = 1.0;
    const attackSamples = sampleRate * 0.05; // 50ms attack
    const decaySamples = sampleRate * 0.15; // 150ms decay
    
    if (i < attackSamples) {
      envelope = i / attackSamples;
    } else if (i > numSamples - decaySamples) {
      envelope = (numSamples - i) / decaySamples;
    }

    const sample = Math.sin(2 * Math.PI * frequency * t) * envelope;
    // Amplitude de 16 bits (-32768 a 32767)
    const val = Math.floor(sample * 32000);
    buffer.writeInt16LE(val, 44 + i * 2);
  }

  return buffer;
}

/**
 * Função de TTS: Chama API externa da ElevenLabs ou realiza fallback para o sintetizador WAV local.
 */
export async function generateTTS(
  text: string,
  elevenlabsApiKey?: string,
  voiceId = '21m00Tcm4TlvDq8ikWAM'
): Promise<{ buffer: Buffer; contentType: string }> {
  if (elevenlabsApiKey && elevenlabsApiKey.trim() !== '') {
    try {
      console.log(`[TTS] Gerando áudio real via ElevenLabs para o texto: "${text}" com a voz: ${voiceId}`);
      const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
        method: 'POST',
        headers: {
          'xi-api-key': elevenlabsApiKey,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          text: text,
          model_id: 'eleven_multilingual_v2',
          voice_settings: {
            stability: 0.5,
            similarity_boost: 0.75
          }
        })
      });

      if (response.ok) {
        const arrayBuffer = await response.arrayBuffer();
        return {
          buffer: Buffer.from(arrayBuffer),
          contentType: 'audio/mpeg'
        };
      } else {
        const errText = await response.text();
        console.error(`[TTS] Erro no ElevenLabs API (${response.status}):`, errText);
      }
    } catch (error) {
      console.error('[TTS] Falha ao conectar na API da ElevenLabs, usando fallback WAV:', error);
    }
  }

  console.log(`[TTS] Utilizando fallback de som sintetizado (WAV) para: "${text}"`);
  const wavBuffer = generateWavBeep(text);
  return {
    buffer: wavBuffer,
    contentType: 'audio/wav'
  };
}
