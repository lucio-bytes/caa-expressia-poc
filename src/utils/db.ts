import { getPrisma } from './prisma';
import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';

const FALLBACK_DIR = path.join(process.cwd(), 'src/data');
const FALLBACK_FILE = path.join(FALLBACK_DIR, 'db-fallback.json');

export interface BotaoData {
  id: string;
  guia_id: string;
  texto: string;
  url_imagem: string;
  url_audio: string;
  ordem: number;
  created_at: Date;
}

export interface GuiaData {
  id: string;
  nome: string;
  icone: string;
  ordem: number;
  created_at: Date;
  botoes: BotaoData[];
}

function getFallbackData(): { guias: any[]; botoes: any[] } {
  if (!fs.existsSync(FALLBACK_DIR)) {
    fs.mkdirSync(FALLBACK_DIR, { recursive: true });
  }
  if (!fs.existsSync(FALLBACK_FILE)) {
    const defaultData = {
      guias: [
        {
          id: '11111111-1111-1111-1111-111111111111',
          nome: 'Sentimentos',
          icone: 'Smile',
          ordem: 0,
          created_at: new Date().toISOString()
        },
        {
          id: '22222222-2222-2222-2222-222222222222',
          nome: 'Alimentação',
          icone: 'Utensils',
          ordem: 1,
          created_at: new Date().toISOString()
        },
        {
          id: '33333333-3333-3333-3333-333333333333',
          nome: 'Ações',
          icone: 'Accessibility',
          ordem: 2,
          created_at: new Date().toISOString()
        }
      ],
      botoes: [
        {
          id: 'b1-1111',
          guia_id: '11111111-1111-1111-1111-111111111111',
          texto: 'Estou feliz',
          url_imagem: '/mock-images/feliz.png',
          url_audio: '/mock-audios/feliz.mp3',
          ordem: 0,
          created_at: new Date().toISOString()
        },
        {
          id: 'b1-2222',
          guia_id: '11111111-1111-1111-1111-111111111111',
          texto: 'Estou triste',
          url_imagem: '/mock-images/triste.png',
          url_audio: '/mock-audios/triste.mp3',
          ordem: 1,
          created_at: new Date().toISOString()
        },
        {
          id: 'b2-1111',
          guia_id: '22222222-2222-2222-2222-222222222222',
          texto: 'Quero água',
          url_imagem: '/mock-images/agua.png',
          url_audio: '/mock-audios/agua.mp3',
          ordem: 0,
          created_at: new Date().toISOString()
        },
        {
          id: 'b2-2222',
          guia_id: '22222222-2222-2222-2222-222222222222',
          texto: 'Quero comer banana',
          url_imagem: '/mock-images/banana.png',
          url_audio: '/mock-audios/banana.mp3',
          ordem: 1,
          created_at: new Date().toISOString()
        },
        {
          id: 'b3-1111',
          guia_id: '33333333-3333-3333-3333-333333333333',
          texto: 'Quero brincar',
          url_imagem: '/mock-images/brincar.png',
          url_audio: '/mock-audios/brincar.mp3',
          ordem: 0,
          created_at: new Date().toISOString()
        },
        {
          id: 'b3-2222',
          guia_id: '33333333-3333-3333-3333-333333333333',
          texto: 'Quero ir ao banheiro',
          url_imagem: '/mock-images/banheiro.png',
          url_audio: '/mock-audios/banheiro.mp3',
          ordem: 1,
          created_at: new Date().toISOString()
        }
      ]
    };
    fs.writeFileSync(FALLBACK_FILE, JSON.stringify(defaultData, null, 2), 'utf-8');
    return defaultData;
  }
  try {
    const content = fs.readFileSync(FALLBACK_FILE, 'utf-8');
    return JSON.parse(content);
  } catch (error) {
    console.error('[DB] Erro ao ler fallback DB:', error);
    return { guias: [], botoes: [] };
  }
}

function saveFallbackData(data: { guias: any[]; botoes: any[] }) {
  fs.writeFileSync(FALLBACK_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

export async function getGuiasCompleto(): Promise<GuiaData[]> {
  const prisma = getPrisma();
  if (prisma) {
    try {
      const dbGuias = await prisma.guia.findMany({
        include: {
          botoes: {
            orderBy: {
              ordem: 'asc'
            }
          }
        },
        orderBy: {
          ordem: 'asc'
        }
      });
      return dbGuias as unknown as GuiaData[];
    } catch (error) {
      console.warn('[DB] Conexão com banco falhou, usando fallback local JSON:', error);
    }
  }

  const { guias, botoes } = getFallbackData();
  return guias.map((g) => {
    const listBotoes = botoes
      .filter((b) => b.guia_id === g.id)
      .sort((a, b) => a.ordem - b.ordem)
      .map((b) => ({
        ...b,
        created_at: new Date(b.created_at)
      }));
    return {
      ...g,
      created_at: new Date(g.created_at),
      botoes: listBotoes
    };
  });
}

export async function addGuia(nome: string, icone: string): Promise<GuiaData> {
  const prisma = getPrisma();
  if (prisma) {
    try {
      const guiasExistentes = await prisma.guia.findMany();
      const ordem = guiasExistentes.length;
      const novaGuia = await prisma.guia.create({
        data: {
          nome,
          icone,
          ordem
        },
        include: {
          botoes: true
        }
      });
      return novaGuia as unknown as GuiaData;
    } catch (error) {
      console.warn('[DB] Falha ao criar guia no banco, usando fallback local JSON:', error);
    }
  }

  const data = getFallbackData();
  const novaGuia = {
    id: randomUUID(),
    nome,
    icone,
    ordem: data.guias.length,
    created_at: new Date().toISOString()
  };
  data.guias.push(novaGuia);
  saveFallbackData(data);

  return {
    ...novaGuia,
    created_at: new Date(novaGuia.created_at),
    botoes: []
  };
}

export async function deleteGuia(guiaId: string): Promise<void> {
  const prisma = getPrisma();
  if (prisma) {
    try {
      await prisma.guia.delete({
        where: { id: guiaId }
      });
      return;
    } catch (error) {
      console.warn('[DB] Falha ao deletar guia no banco, usando fallback local JSON:', error);
    }
  }

  const data = getFallbackData();
  data.guias = data.guias.filter((g) => g.id !== guiaId);
  data.botoes = data.botoes.filter((b) => b.guia_id !== guiaId);
  saveFallbackData(data);
}

export async function addBotao(
  guiaId: string,
  texto: string,
  urlImagem: string,
  urlAudio: string
): Promise<BotaoData> {
  const prisma = getPrisma();
  if (prisma) {
    try {
      const existingCount = await prisma.botao.count({
        where: { guia_id: guiaId }
      });
      if (existingCount >= 10) {
        throw new Error('A guia já possui o limite de 10 botões.');
      }

      const novoBotao = await prisma.botao.create({
        data: {
          guia_id: guiaId,
          texto,
          url_imagem: urlImagem,
          url_audio: urlAudio,
          ordem: existingCount
        }
      });
      return novoBotao as unknown as BotaoData;
    } catch (error: any) {
      if (error.message && error.message.includes('limite')) {
        throw error;
      }
      console.warn('[DB] Falha ao adicionar botão no banco, usando fallback local JSON:', error);
    }
  }

  const data = getFallbackData();
  const botoesDaGuia = data.botoes.filter((b) => b.guia_id === guiaId);
  if (botoesDaGuia.length >= 10) {
    throw new Error('A guia já possui o limite de 10 botões.');
  }

  const novoBotao = {
    id: randomUUID(),
    guia_id: guiaId,
    texto,
    url_imagem: urlImagem,
    url_audio: urlAudio,
    ordem: botoesDaGuia.length,
    created_at: new Date().toISOString()
  };

  data.botoes.push(novoBotao);
  saveFallbackData(data);

  return {
    ...novoBotao,
    created_at: new Date(novoBotao.created_at)
  };
}

export async function deleteBotao(botaoId: string): Promise<void> {
  const prisma = getPrisma();
  if (prisma) {
    try {
      await prisma.botao.delete({
        where: { id: botaoId }
      });
      return;
    } catch (error) {
      console.warn('[DB] Falha ao deletar botão no banco, usando fallback local JSON:', error);
    }
  }

  const data = getFallbackData();
  const botaoToDelete = data.botoes.find((b) => b.id === botaoId);
  if (botaoToDelete) {
    data.botoes = data.botoes.filter((b) => b.id !== botaoId);
    const guiaId = botaoToDelete.guia_id;
    const botoesRestantes = data.botoes
      .filter((b) => b.guia_id === guiaId)
      .sort((a, b) => a.ordem - b.ordem);
    
    botoesRestantes.forEach((b, index) => {
      b.ordem = index;
    });
    
    saveFallbackData(data);
  }
}
