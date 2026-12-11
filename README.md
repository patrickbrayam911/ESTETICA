# Áurea: landing page com a luz do fim de tarde

![Rolagem da página: do hero com a luz do cobogó até o fecho em plena luz âmbar](screenshots/scroll.gif)

Landing page de uma clínica de estética **fictícia** em São Paulo, feita como projeto de portfólio.
O conceito: **a página é uma sala ao fim da tarde**. A luz âmbar atravessa um cobogó sobre um fundo
marrom-escuro e vai se deslocando com a rolagem, como o sol baixando. A página termina em plena luz, com
os horários livres para agendar.

**Ver online:** https://patrickbrayam911.github.io/Projeto-Estetica/

| Agendamento | Confirmação |
|---|---|
| ![Modal de agendamento com dias e horários livres](screenshots/agendamento.jpg) | ![Confirmação da reserva simulada](screenshots/confirmacao.jpg) |
| **A avaliação** | **Quem cuida** |
| ![Linha do tempo dos 40 minutos e preço](screenshots/avaliacao.jpg) | ![Retrato da profissional e citação](screenshots/quem-cuida.jpg) |

![Versão mobile](screenshots/mobile.jpg)

## Destaques

- **A primeira tela já agenda.** Os próximos horários livres da avaliação aparecem no hero, clicáveis,
  com preço, duração e nome da profissional. Não é um botão que leva para outro lugar.
- **Agenda simulada com regras reais** (`src/agenda.js`): domingos fechados, sábado só até as 14h,
  horários que já passaram somem e a ocupação é gerada de forma determinística. A confirmação informa o dia
  por extenso, quem atende e o próximo passo, e oferece "Alterar horário".
- **Luz de cobogó em CSS puro.** É um degradê recortado por uma máscara de furos e projetado em
  perspectiva: as manchas são nítidas perto do cobogó e se abrem ao se afastar. A posição acompanha a
  rolagem por uma variável CSS atualizada em `requestAnimationFrame`. Sem canvas nem WebGL.
- **Feita para o celular**: menu recolhível, barra fixa com "Agendar avaliação" e WhatsApp, horários em
  trilho horizontal, áreas de toque de 44px ou mais e modal em formato de folha.
- **Acessível**: `<dialog>` nativo, foco levado ao resultado depois da confirmação, erros anunciados com
  `role="alert"`, link para pular ao conteúdo, foco visível em tudo e respeito a `prefers-reduced-motion`.
- **Fotos geradas com IA, sem texto falso.** Os prompts estão em [`prompts.md`](prompts.md). Cada foto foi
  convertida para WebP (de cerca de 3 MB para 42 a 195 KB), tem uma versão de 800px servida por `srcset` e
  guarda o próprio prompt num `.json` ao lado.

## Números (Lighthouse, build de produção)

| | Desempenho | Acessibilidade | Boas práticas | SEO |
|---|---|---|---|---|
| Mobile | 100 | 100 | 100 | 100 |
| Desktop | 100 | 100 | 100 | 100 |

CLS 0 no mobile (0,03 no desktop) · LCP 1,5 s no mobile e 0,6 s no desktop · TBT ≤ 10 ms.

## Processo

Este site é um redesign. A primeira versão era um template bege de spa (fundo creme, Playfair Display,
cards iguais) com fotos recortadas de um mockup de IA, uma delas com texto embaralhado na parede. Uma
crítica com a skill [Impeccable](https://github.com/pbakaus/impeccable) deu 18 de 32 pontos nas heurísticas
de Nielsen e listou 17 problemas, entre eles:

- não havia navegação no celular;
- o agendamento aceitava domingos e horários com a clínica fechada;
- faltavam preço, nome de quem atende e contato.

A direção "Luz das Cinco" foi escolhida entre propostas visuais diferentes. Depois passou por uma revisão
final independente até ser aprovada. As decisões ficaram registradas em [`PRODUCT.md`](PRODUCT.md) (o que o
produto é) e [`DESIGN.md`](DESIGN.md) (tokens, tipografia e regras visuais).

## Stack

- [Vite 8](https://vite.dev) + React 19, sem biblioteca de UI
- CSS puro com custom properties (tokens em `src/style.css`, documentados no `DESIGN.md`)
- Bricolage Grotesque (títulos) e Hanken Grotesk (texto) pelo Google Fonts
- Fotos geradas no Higgsfield e otimizadas com Python (Pillow)
- GitHub Pages servindo a pasta `docs/`

## Rodando localmente

```bash
npm install
npm run dev       # http://localhost:5173/Projeto-Estetica/
npm run build     # build estático em docs/ (é o que o GitHub Pages publica)
npm run preview   # serve o build
```

## Estrutura

```
src/
├─ main.jsx        # página e componentes (hero, avaliação, tratamentos, agendamento)
├─ data.js         # todos os textos e dados fictícios
├─ agenda.js       # regras da agenda simulada
├─ style.css       # tokens e estilos
└─ assets/         # fotos luz-*.webp (+ versões -800 e .json com o prompt)
public/            # favicon
docs/              # build de produção publicado no GitHub Pages (gerado, não editar)
screenshots/       # imagens deste README
prompts.md         # prompts das fotos e do vídeo opcional
PRODUCT.md         # produto, público e princípios
DESIGN.md          # sistema visual
```

## Créditos

Projeto de portfólio por **Patrick Borges**. Áurea é uma clínica fictícia: a profissional, o registro, os
depoimentos, o endereço e o número de WhatsApp são inventados, e o preço é um valor de exemplo. O
agendamento é só uma simulação: nenhum dado é enviado. Fotos geradas com IA.
