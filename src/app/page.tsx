import { getGuiasAction } from './actions';
import CAAApp from './caa-app';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Fale Fácil - Painel Assistivo de CAA',
  description: 'Painel de Comunicação Alternativa e Ampliada (CAA) com botões de áudio personalizáveis e sintetizador de voz (TTS) para crianças com dificuldades de verbalização.',
  keywords: 'CAA, comunicação alternativa, autismo, tecnologia assistiva, paralisia cerebral, fonoaudiologia, educação especial',
  authors: [{ name: 'Fale Fácil CAA' }],
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no',
};

export default async function Page() {
  // Busca os dados diretamente no servidor no primeiro carregamento (SSR/RSC)
  const initialGuias = await getGuiasAction();
  
  return <CAAApp initialGuias={initialGuias} />;
}
export const dynamic = 'force-dynamic';
