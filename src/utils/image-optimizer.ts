/**
 * Utilitário executado no cliente para redimensionar, cortar em formato quadrado
 * e converter uma imagem selecionada pelo usuário em um Blob WebP comprimido.
 * 
 * @param file O arquivo de imagem original selecionado pelo usuário (File)
 * @param targetSize O tamanho final em pixels para o quadrado (padrão: 512)
 * @param quality A qualidade da compressão WebP de 0 a 1 (padrão: 0.8)
 * @returns Um Promise que resolve em um Blob do tipo 'image/webp'
 */
export function optimizeImageToWebP(
  file: File,
  targetSize = 512,
  quality = 0.8
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    // 1. Cria uma URL de objeto para a imagem selecionada
    const imageUrl = URL.createObjectURL(file);
    const img = new Image();

    img.onload = () => {
      try {
        // 2. Inicializa o Canvas
        const canvas = document.createElement('canvas');
        canvas.width = targetSize;
        canvas.height = targetSize;
        const ctx = canvas.getContext('2d');

        if (!ctx) {
          throw new Error('Não foi possível obter o contexto 2D do Canvas.');
        }

        // 3. Calcula as coordenadas para cortar a imagem de forma quadrada centralizada (aspect fill)
        const srcWidth = img.width;
        const srcHeight = img.height;
        let sx = 0;
        let sy = 0;
        let sWidth = srcWidth;
        let sHeight = srcHeight;

        if (srcWidth > srcHeight) {
          // Imagem mais larga que alta: corta as laterais
          sWidth = srcHeight;
          sx = (srcWidth - srcHeight) / 2;
        } else if (srcHeight > srcWidth) {
          // Imagem mais alta que larga: corta o topo/base
          sHeight = srcWidth;
          sy = (srcHeight - srcWidth) / 2;
        }

        // Desenha um fundo branco (caso a imagem tenha transparência)
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, targetSize, targetSize);

        // Desenha a imagem cortada e redimensionada no canvas
        ctx.drawImage(img, sx, sy, sWidth, sHeight, 0, 0, targetSize, targetSize);

        // 4. Exporta como WebP
        canvas.toBlob(
          (blob) => {
            // Revoga a URL do objeto para liberar memória
            URL.revokeObjectURL(imageUrl);

            if (blob) {
              resolve(blob);
            } else {
              reject(new Error('A conversão do Canvas para Blob falhou.'));
            }
          },
          'image/webp',
          quality
        );
      } catch (err) {
        URL.revokeObjectURL(imageUrl);
        reject(err);
      }
    };

    img.onerror = () => {
      URL.revokeObjectURL(imageUrl);
      reject(new Error('Falha ao carregar a imagem original para otimização.'));
    };

    // Define a origem para iniciar o carregamento da imagem
    img.src = imageUrl;
  });
}
