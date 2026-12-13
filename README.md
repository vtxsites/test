# VizproTV — Site institucional

Site institucional da VizproTV (Araxá-MG), construído em Vite + React + TypeScript + Tailwind CSS, com animações em GSAP.

## Rodando o projeto

```bash
npm install
npm run dev        # ambiente de desenvolvimento, com hot-reload
```

Para gerar a versão de produção:

```bash
npm run build       # gera a pasta dist/
npm run preview     # serve a pasta dist/ localmente, para conferir o build final
```

Para publicar, basta subir o conteúdo de `dist/` em qualquer hospedagem estática
(Netlify, Vercel, Cloudflare Pages, ou o próprio servidor do domínio
`vizprotv.com.br`).

## Estrutura

```
src/
  components/
    Header.tsx              navegação fixa + menu mobile
    Footer.tsx
    sections/                uma seção por arquivo (Hero, Sobre, Servicos, TVIndoor,
                              ProducaoAudiovisual, Portfolio, PorQueEscolher, Contato)
    ui/
      Button.tsx              botão com microinteração de toque instantâneo
      SectionHeading.tsx      cabeçalho padrão de seção
      ScreenMockup.tsx        mockup da tela vertical (diferencial da marca)
      BorderBeam.tsx          brilho de borda giratório (autoral, em CSS)
      SplitText.tsx           revelação de texto palavra a palavra (autoral, em GSAP)
      WhatsAppFloatingButton.tsx
      icons/InstagramIcon.tsx  lucide-react não inclui ícones de marca
  hooks/
    useScrollReveal.ts        revelação coreografada ao rolar (Animação 1)
    useParallax.ts             parallax discreto (Animação 2)
    usePrefersReducedMotion.ts
  lib/gsap.ts                 registro único dos plugins do GSAP
  data/content.ts              todo o texto do site, centralizado
```

## Pendências (dependem de material real da VizproTV)

- **Portfólio**: a seção está pronta, mas com placeholders `[A PREENCHER]` — os
  trabalhos reais existem, mas ainda não foram enviados pelo cliente.
- **Fotos próprias**: o site usa, hoje, apenas uma foto de banco (Unsplash,
  licença gratuita — crédito visível na seção "Produção Audiovisual"). Quando
  houver fotos reais das telas instaladas ou dos bastidores de produção, elas
  podem substituir os mockups/ilustrações.
- **Outras redes sociais ou diferenciais**, caso existam além dos já
  confirmados.

## Observação sobre as bibliotecas de efeito

O brief sugeria avaliar Magic UI e React Bits para o "Border Beam" (brilho de
borda) e o "Split Text" (texto revelado palavra a palavra). Como este ambiente
de desenvolvimento não tem acesso de rede a `magicui.design` nem a
`reactbits.dev` (necessário para instalar os componentes via CLI), os dois
efeitos foram recriados à mão, só com CSS e GSAP — mesmo resultado visual, sem
dependência extra. Veja `BorderBeam.tsx` e `SplitText.tsx`.
