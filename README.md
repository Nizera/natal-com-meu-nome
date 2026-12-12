# Histórias de Natal com o meu nome

Página de vendas (raiz) e gerador do livrinho personalizado (`/gerador`) do produto infantil cristão de Natal.

- Landing em HTML/CSS real (texto selecionável, grade visual das 15 histórias, páginas reais, planos, garantia e FAQ); blocos de imagem antigos não são mais usados na página.
- Vídeo narrado de 46s com play/som logo após o hero (`assets/video-narrado.mp4`, otimizado 720×1280); loop de capas com trilha instrumental de Noite Feliz gerada (melodia em domínio público, arranjo próprio), botão “Ouvir com som” — um áudio por vez.
- Essencial R$ 19,90 · Completo R$ 27,90 · bump irmão +R$ 7,90
- Checkout Flowyn ainda não criado: CTAs marcados como placeholder na página.
- Assets binários ficam como `.b64` no repo e são decodificados no build da Vercel (`scripts/decode-assets.mjs`).
- O PDF é montado no aparelho da cliente; o nome da criança não é enviado nem guardado em servidor.
