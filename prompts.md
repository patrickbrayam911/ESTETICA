# Prompts de imagem e vídeo · Áurea (Luz das Cinco)

Prompts para gerar no Higgsfield os materiais do site redesenhado. Estão em inglês porque os modelos respondem melhor assim.

## Regras para todas as gerações

- **Nenhum texto, placa, logo ou crachá na imagem.** Texto gerado por IA sai embaralhado e foi esse o problema das fotos antigas.
- Use a maior resolução disponível.
- Mantenha a mesma luz em tudo: fim de tarde, âmbar, passando por um cobogó de furos redondos, com fundo marrom-escuro quente. Isso é o que liga as fotos ao visual do site.
- Formato final: `.webp` ou `.jpg`. Depois de gerar, renomeie exatamente como indicado abaixo.

## Onde colocar os arquivos

Salve em `src/assets/` com estes nomes exatos. O site encaixa cada um sozinho no lugar certo:

| Arquivo | Proporção | Tamanho mínimo | Onde aparece |
|---|---|---|---|
| `luz-helena.webp` | 4:5 (vertical) | 1600 × 2000 | Seção "Quem cuida de você" |
| `luz-sala.webp` | 3:2 (paisagem) | 2400 × 1600 | Seção "Uma sala, uma pessoa por vez" |
| `luz-detalhe.webp` | 4:5 (vertical) | 1600 × 2000 | Ainda não tem lugar na página; será encaixada quando chegar |

---

## 1. `luz-sala`: a sala da clínica

Paisagem 3:2, pelo menos 2400 × 1600.

```
Editorial interior photograph of a small, quiet aesthetics treatment room in São Paulo at late afternoon golden hour. Warm amber sunlight pours through a Brazilian cobogó breeze-block wall of circular openings, casting a grid of round light spots and soft shadows across a treatment bed with folded linen towels, a terracotta clay wall and dark walnut wood. Deep warm umber shadows, glowing amber highlights, calm and unhurried mood. Shot on 35mm, natural light only, slight film grain, shallow depth of field. No people, no text, no signage, no logos, no lettering anywhere.
```

## 2. `luz-helena`: retrato da profissional (Dra. Helena Prado, fictícia)

Vertical 4:5, pelo menos 1600 × 2000.

```
Environmental portrait of a Brazilian woman in her early forties, an aesthetics clinician, standing calmly in a dim, warm room, looking at the camera with a gentle, confident half-smile. She wears a plain unadorned off-white linen clinical jacket, no name badge, no embroidery. Golden-hour amber sunlight falls through a cobogó breeze-block wall, painting round light spots across her shoulder and the terracotta wall behind her; the rest falls into deep warm umber shadow. Natural skin texture, minimal makeup, not retouched. 85mm lens, natural light, editorial photography. No text, no logos, no lettering.
```

## 3. `luz-detalhe`: detalhe do cuidado

Vertical 4:5, pelo menos 1600 × 2000.

```
Close-up editorial photograph of a clinician's hands gently touching a client's cheek during a facial skin evaluation, the client relaxed with eyes closed, lying on linen. Warm amber golden-hour light through a cobogó breeze-block wall casts round light spots across the skin and fabric, with deep warm umber shadows around. Tender, unhurried, intimate mood, natural skin texture. 50mm lens, natural light, fine film grain. No text, no logos, no lettering.
```

---

## Opcional: vídeo de fundo do hero (`luz-hero.mp4`)

É um extra. O site já tem a luz do cobogó desenhada em código e funciona sem vídeo. Se o vídeo ficar bom, ele pode ocupar o lugar dessa luz no topo da página.

Paisagem 16:9, 5 a 8 segundos, pensado para rodar em loop, **sem pessoas e sem texto**.

```
Slow cinematic shot of late afternoon golden sunlight streaming through a Brazilian cobogó breeze-block wall with circular openings, projecting a pattern of round amber light spots onto a dark terracotta plaster wall. The light patches drift very slowly sideways as the sun lowers, edges softening with distance, fine dust floating in the warm light beams. Deep umber shadows, warm amber highlights, calm and meditative. Static locked-off camera, no people, no text, no logos. Seamless loop.
```

Dicas para o vídeo:
- Câmera parada. Só a luz se move.
- Se der para escolher, gere a versão mais escura. O título do site fica por cima, à esquerda.
- O site respeita quem desativa animações no sistema: para essas pessoas, entra a luz estática.

---

## Como me mandar

Compacte tudo num `.zip`, com os nomes já certos, e me envie. Antes de encaixar, eu confiro cada imagem (texto embaralhado, resolução, consistência da luz).
