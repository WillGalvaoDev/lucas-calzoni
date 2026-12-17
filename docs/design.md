# Design — Lucas Calzoni (v3 · "Agência")

Direção visual, narrativa e design system completo. **A v3 substitui integralmente a v2 ("editorial minimalista")**: por decisão do Lead em 2026-12-16, o site é repaginado para ler como uma landing de agência, tendo como referência de arte **vonder.ai** (estúdio Rejouice). Tudo o que a v2 proibia e a v3 permite está listado na seção 11.

> **Regra de referência**: copiamos **técnica, estrutura, ritmo e proporção** da Vonder. Nunca copiamos assets, texto, marca, logotipo ou fontes licenciadas dela. Capturas de referência ficam em `docs/design-references/vonder/` (uso interno, não publicadas no site).
>
> **Prioridade da fase**: arte primeiro. Performance (peso de vídeo, LCP) é tratada numa segunda etapa — ver `architecture.md` §8. Acessibilidade **não** é adiada.

---

# 1. Direção visual

**Cinematográfico, editorial e silencioso, com produção de agência.** A página deve parecer uma campanha fotografada e montada por um estúdio: fotografia e vídeo dominantes, serifa grande e leve, micro-rótulos em caixa alta, muito ar em branco, e movimento que acontece com o scroll.

## 1.1 O que extraímos da Vonder (inventário)

Medido no site ao vivo em 1440×900. Capturas: `hero-loaded.webp`, `hero-scroll.webp`, `sections-1..4.webp`.

| Aspecto | Vonder | Tradução para o Lucas |
|---|---|---|
| Hero | Plate liso oliva-acinzentado com grão; wordmark serifado gigante de borda a borda; sujeito recortado (vídeo com alfa) **na frente** do wordmark; frase em itálico + subtítulo + CTA centralizados sobre o torso | Idêntico na estrutura — ver §8 Hero |
| Chegada do sujeito | Vídeo começa invisível em `scale(.76) translateY(-155px)`, chega a `scale(1)` em ~2s com desaceleração, toca **uma vez** (9,7s) e congela no último quadro | Idêntico — vídeo do ator, 8s |
| Tipografia | Uma serifa (GT Canon, 300/400, itálico) para títulos **e** texto; uma grotesca só para micro-rótulos 11px caixa alta | Newsreader (300/400 + itálico) para tudo; Manrope só para micro-rótulos |
| Cor | Quase monocromática: tinta `#0F0F0F`, papel `#EFEEE9`, branco, pedra clara; sem cor de acento | Monocromática; o acento dourado da v2 é aposentado (§3) |
| Navegação | Botão "MENU ⠿" claro de canto arredondado no topo esquerdo; links mínimos à direita; menu em overlay | Idêntico em estrutura (§8 Navbar) |
| Declarações | Parágrafo serifado centralizado ~36px cujas palavras passam de cinza a tinta conforme o scroll; ícones pequenos inline; palavras sublinhadas | Abertura de Sobre (§8) |
| Listas | Linhas com fio de 1px: título serifado à esquerda, descrição em cinza no meio, imagem à direita | Trabalhos (§8) |
| Faixas de imagem | Carrossel horizontal de cards de foto, rótulo caixa alta + descrição serifada cinza | Galeria (§8) |
| Split editorial | Retrato sangrado de um lado, citação centralizada do outro, rótulos verticais rotacionados nas bordas | Galeria/Depoimento (§8) |
| Fecho | Foto sangrada com título em itálico sobreposto + link sublinhado em caixa alta | Contato (§8) |
| Footer | Preto com grão, muito espaço vazio, colunas minúsculas em caixa alta | Footer (§8) |
| Motion | Rolagem suave (Lenis); revelações ligadas ao scroll; nada pulsa nem fica em loop | §7 |

## 1.2 Princípios

1. **A imagem manda.** Fotografia e vídeo ocupam a maior área de toda seção que os tem. Texto é legenda de campanha, não conteúdo de documento.
2. **Uma serifa, dois registros.** Romano leve para afirmar, itálico para a voz poética (frases de efeito, nomes de seção sobre imagem). A grotesca nunca passa de 12px.
3. **Monocromia.** Contraste por luminosidade e escala, nunca por cor. Não há cor de acento.
4. **Ar.** Seções claras têm margens verticais generosas (≥ 10rem desktop). Uma seção deve parecer vazia antes de parecer cheia.
5. **Movimento é montagem.** Movimento acontece na chegada e no scroll, como corte de filme. Nada fica em loop, pulsa ou flutua sozinho.
6. **Centro para declarações, grade para informação.** Declarações e frases de efeito são centralizadas; listas, fichas e créditos seguem a grade de 12 colunas alinhada à esquerda.

## 1.3 O arco de luz

```
Hero (plate oliva, escuro) → Sobre, Trabalhos e Galeria (uma superfície `paper` contínua) → Reel (ink com grão: a sala apaga as luzes) → Contato (tela dividida, escuro) → Footer (uma linha, preto)
```

---

# 2. Narrativa

| # | Seção | Função | Tradução Vonder |
|---|---|---|---|
| 1 | Hero | A aparição: o ator vira para a câmera | Hero Vonder |
| 2 | Sobre | Quem é, em uma declaração + ficha | Intro com palavras reveladas + "Watch the film" |
| 3 | Trabalhos | A prova | Lista "Product Details" |
| 4 | Galeria + Reel | O corpo em cena | Faixa "Less phone. More presence." + split com retrato |
| 5 | Contato | O convite | Fecho "Prescription" |
| 6 | Footer | Assinatura | Footer Vonder |

---

# 3. Cores

| Token | Hex | Uso |
|---|---|---|
| `ink` (`--foreground` claro) | `#0F0F0F` | Texto principal, botões escuros, Footer |
| `paper` | `#EFEEE9` | Fundo de seção "papel"; texto sobre escuro |
| `white` (`--background` claro) | `#FFFFFF` | Fundo de seção "branco" |
| `stone` (`--surface`) | `#EFEDE8` | Fundo de cards de imagem / placas |
| `plate` | `#6F6D64` | **Exclusivo da Hero**: fundo oliva-acinzentado atrás do ator |
| `muted` claro | `#6B6B66` | Texto secundário sobre branco/papel (5.3:1 sobre branco) |
| `muted` escuro | `#9A9992` | Texto secundário sobre ink (≥ 6:1) |
| `line` claro | `#E2E0DA` | Fios de 1px |
| `line` escuro | `color-mix(paper 16%, ink)` | Fios sobre escuro |

- **O acento `#8A6D4E` é aposentado.** Foco usa `ink` (ou `paper` sobre escuro).
- **Grão**: Hero e Footer recebem uma camada de ruído (SVG `feTurbulence` estático, opacidade 6–10%, `mix-blend-mode: overlay`). É textura de película, não gradiente; é estático.
- **Gradientes**: só o véu de legibilidade (preto 0→35%) na base de fotos sangradas com texto por cima. Nenhum gradiente decorativo.
- **Contraste AA continua obrigatório**: texto sobre `plate` usa `paper` (`#EFEEE9` sobre `#6F6D64` = 4.9:1); o itálico grande da Hero é texto grande (3:1 basta) mas mantém 4.5:1.

---

# 4. Tipografia

- **Serifa — Newsreader Variable** (já self-hosted). Pesos **300** (display) e **400** (texto/títulos menores). **Itálico passa a ser importado** (`standard-italic.css`): é o segundo registro da voz.
- **Grotesca — Manrope Variable**, peso 500, **somente** micro-rótulos em caixa alta.
- GT Canon (fonte da Vonder) é comercial e não é usada.

## 4.1 Escala

| Token | Valor | Peso | Uso |
|---|---|---|---|
| `--text-mast` | `clamp(5.5rem, 21vw, 22rem)` | 400, caixa alta, `leading-[0.8]`, `tracking-[-0.02em]` | **Wordmark gigante da Hero, único consumidor** |
| `--text-display` | `clamp(2.25rem, 3.4vw, 3.25rem)` | 300 (romano) ou 300 itálico | H1 itálico da Hero; títulos de seção ("A living map…") |
| `--text-statement` | `clamp(1.5rem, 2.6vw, 2.5rem)` | 400, `leading-[1.2]` | Declaração centralizada com palavras reveladas |
| `--text-title` | `clamp(1.25rem, 1.6vw, 1.5rem)` | 400 | Títulos de item, de card, citações, itálico sobre imagem |
| `--text-body` | `1.125rem` (18px), `leading-[1.25]` | 400 | Texto serifado (descrições, bio) |
| `--text-small` | `1rem` | 400 | Legendas serifadas em cinza |
| `--text-label` | `0.6875rem` (11px), `tracking-[0.05em]`, caixa alta | Manrope 500 | Micro-rótulos, botões, nav |

- Letter-spacing negativo leve (`-0.01em` a `-0.02em`) em toda serifa ≥ 20px.
- A grotesca nunca aparece em texto corrido nem acima de 12px.

---

# 5. Grade, espaço e forma

- **Container**: margem lateral fixa de `20px` em todos os breakpoints para nav e elementos sangrados (a Vonder usa margens finas e iguais). Conteúdo textual usa grade de 12 colunas, gutter `20px`, centralizada em até `1240px`.
- **Espaço vertical de seção**: `6rem` mobile / `8rem` tablet / `11rem` desktop.
- **Cantos**: **controles** (botões, menu, cards de vidro) têm raio `8px`. **Fotografia, vídeo e seções** têm canto reto.
- **Sombras**: nenhuma.
- **Fios**: 1px, cor `line`.

---

# 6. Imagem e vídeo

- **Originais em `public/assets/images/` continuam intocados.** Derivados (recortes, vídeo com alfa, pôsteres, miniaturas) são **arquivos novos** em `public/media/`, gerados por pipeline reprodutível (ver `architecture.md` §9).
- **Tratamentos permitidos**: cor plena (padrão); recorte com alfa (Hero); véu inferior de legibilidade em foto sangrada com texto. Escala de cinza deixa de ser obrigatória em Sobre.
- **Fotografia pode se mover com o scroll**: parallax vertical de até 8% da altura e escala até 1.08, sempre ligado ao scroll (nunca autônomo, nunca em loop).
- **Vídeo gerado por IA**: o vídeo da Hero foi gerado a partir de fotografia real do ator e curado pelo Lead. Nenhum outro uso de imagem sintética sem nova decisão.

---

# 7. Motion

| Token | Valor | Uso |
|---|---|---|
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Chegadas |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Transições de estado, overlay de menu |
| `--dur-fast` | `200ms` | Hover, foco |
| `--dur-base` | `600ms` | Revelações por scroll |
| `--dur-hero` | `2000ms` | Chegada do ator |

- **Rolagem suave global (Lenis)**: duração 1,2s com saída exponencial por gesto de roda; no toque, rolagem nativa. Desligada sob `prefers-reduced-motion`.
- **Revelações por scroll** em todas as seções, cada uma uma vez só:
  - títulos de seção por **máscara** (o texto sobe de dentro de uma janela, 1,1s — `LineReveal`);
  - blocos de texto por fade + `translateY(24px)`, 600ms;
  - **fios que se desenham** da esquerda para a direita (1,4s — `DrawnRule`) nas linhas do dossiê e dos créditos;
  - fotos por **cortina** (`clip-path` de baixo para cima, 1,6s) — Contato.
- **Palavras reveladas** (declaração de Sobre): cada palavra vai de `opacity .35` a `1` conforme o progresso do scroll do bloco — é o único efeito *scrub* de texto.
- **Reel**: o quadro se abre (máscara) e o pôster desce de 115% para 100%, ligado ao scroll; rótulo que segue o cursor.
- **Marcas de capítulo**: fio que se desenha de cima para baixo, losango que gira até 45°, numeral que aparece — tudo ligado ao scroll.
- **Galeria presa**: a seção trava na tela e a faixa de retratos anda na horizontal conforme a rolagem vertical; a foto dentro de cada card anda ±4% em sentido contrário; um fio de 1px marca o progresso.
- **Parallax de imagem**: só em fotos grandes (Contato, galeria), ligado ao scroll.
- **Hover em Trabalhos**: as outras linhas recuam para 35% e o título apontado anda 12px.
- **Nada em loop. Nada autônomo depois que a página assenta.** O vídeo da Hero toca uma vez e congela.
- **`prefers-reduced-motion: reduce`**: sem Lenis, sem parallax, sem scrub, sem trava da galeria (vira rolagem horizontal nativa); o vídeo não toca — a Hero mostra o **último quadro**; revelações já no estado final.

---

# 8. Specs por seção

## Navbar

- Fixa, sem fundo, sobre todas as seções; margem `20px`.
- **Esquerda**: botão "MENU ⠿" (`--text-label`, fundo `paper`, texto `ink`, raio 8px, altura 38px). Ao rolar além da Hero, recolhe para um quadrado 38×38 só com o ícone (rótulo em `sr-only`): `ink` sobre seções claras, `paper` sobre seções escuras.
- **Direita**: toggle PT/EN e link "CONTATO", em `--text-label`.
- **Tom automático**: seções escuras se marcam com `data-tone="dark"` (Hero, Contato, Footer); a Navbar mede ao vivo qual seção está sob ela e usa `paper` sobre escuras, `ink` sobre claras. Medido, nunca suposto pela ordem das seções.
- **Menu overlay**: painel `paper` cobrindo a tela; links das seções em serifa itálica grande, empilhados à esquerda; botão "FECHAR"; `Esc` fecha, foco preso, foco devolvido ao botão (`Sheet` existente).
- **Não há wordmark na Navbar**: o nome é a Hero.

## Hero — réplica da Vonder

**Camadas (de trás para a frente):**

1. **Plate**: `plate` com **luz de estúdio** — gradiente radial estático, mais claro atrás do ator (`#8A877C`) caindo para cantos escuros (`#4B4B44`) — e grão. O ator foi filmado em fundo claro com luz alta; num plate liso ele parecia colado. A luz no plate dá ao fundo a mesma fonte de luz do vídeo (é o que a foto de fundo da referência faz).
2. **Nome**: "CALZONI" em `--text-mast`, caixa alta, `paper`, centralizado, topo em `max(5.5rem, 10svh)`. Logo abaixo, **"Lucas"** em romano (sem itálico — decisão do Lead, 2026-12-17) com **metade do corpo** do sobrenome (`clamp(1.5rem, 10vw, 11rem)`), alinhado à esquerda **no eixo x do "C"** (os dois num bloco `w-fit` centralizado). Ambos ficam **atrás do ator**: a cabeça cobre o meio do sobrenome e o ator pode cobrir parte do primeiro nome. Bloco `aria-hidden`; o `<h1>` real é sr-only.
3. **Ator**: vídeo recortado com alfa, centralizado, **enquadramento fechado** (`190svh` desktop, `140svh` mobile — cabeça e peito dominam a tela, como na referência). Topo calculado para o alto da cabeça (14,4% do quadro) cair no meio das letras: `top = mast-top + 7.5vw − 0.144 × altura`. Gradação CSS `brightness(.9) contrast(1.05) saturate(.88) sepia(.1)` para encaixar o vídeo high-key no plate oliva.

**Nada de texto sobre o ator** — sem frase, subtítulo ou CTA na Hero (decisão do Lead, 2026-12-17).

**Movimento:**

- **O ator não tem chegada.** Como na referência, ele já está em cena quando a página abre: enquanto o vídeo carrega, o **primeiro quadro** recortado ocupa o lugar exato do canvas; o vídeo assume sem salto.
- **O nome tem** (pedido do Lead, 2026-12-17): cada letra de "CALZONI" sobe de trás de uma linha de horizonte invisível (corte só por baixo, nunca nas serifas), 90 ms depois da anterior, 1,6 s com `--ease-out`; "Lucas" sobe inteiro em seguida. CSS puro — começa no primeiro quadro do HTML pré-renderizado, sem esperar o JavaScript. Sob reduced motion o nome já nasce no lugar.
- O vídeo toca **uma vez** (8s: perfil → vira para a câmera → cruza os braços) e o **último quadro** estático assume ao final.
- Scroll: o ator sobe ~10% e o nome ~4% (parallax leve), sem pin.
- **Reduced motion**: último quadro estático, sem vídeo nem parallax.
- **Recorte**: máscara com suavização temporal, descontaminação de borda (remove o cinza do fundo vazado no cabelo/ombros) e estrangulamento de ~1px — elimina a "aura" clara (ver `architecture.md` §9).

## Capítulos e fio condutor

- As seções abaixo da Hero são **capítulos numerados** (I Sobre · II Trabalhos · III Galeria · IV Reel · V Contato; sem embed real do reel, ele sai e Contato vira IV — `src/lib/chapters.ts`) — a mesma numeração aparece em três lugares, e é ela que costura a página numa sequência só:
  - **Marca de capítulo** (`ChapterMark`) abrindo cada seção: um fio vertical de 1px que desce da borda da seção anterior e se desenha com o scroll, um losango de 7px que gira até 45° e o numeral romano em serifa itálica. É o único ornamento do site. No Reel o fio desce sobre o `ink` — a passagem do papel ao escuro — e segue escuro no Contato.
  - **Indicador da Navbar**: fora da Hero, ao lado do botão de menu, o numeral e o nome do capítulo corrente, trocando com um deslize curto.
  - **Menu overlay**: cada link precedido do seu numeral.
- Decorativos para leitores de tela (`aria-hidden`): a estrutura vem dos títulos.

## Sobre

- Fundo `paper`. Três tempos, nesta ordem, sem nada interrompendo os dois primeiros:
  1. **Declaração + biografia**: micro-rótulo "SOBRE", a declaração (`<h2>`, `--text-statement`, centralizada, palavras reveladas, "A atuação" sublinhado) e, logo abaixo, a biografia na mesma coluna centralizada (máx. 34rem), em `--text-body` `muted-ink` — continuação da frase, não um segundo destaque.
  2. **Dossiê** em linhas com fio desenhado (grade 12 col.: rótulo em 3, conteúdo em 9): Ficha técnica → Formação → Habilidades (só com dados) → Representação; a assinatura fecha à direita.

## Trabalhos

- Fundo `paper` (a página é uma superfície contínua até o Contato — menos troca de fundo, mais silêncio). Título por máscara, centralizado.
- **Linha de crédito**: título serifado à esquerda; papel e créditos em `muted-ink` no meio; ano e categoria em micro-rótulo à direita. Fio desenhado no topo de cada linha e um fio de fechamento.
- **Sem accordion**: tudo o que existe no dado fica visível; campo ausente não renderiza.
- Hover: ver §7.

## Galeria

- Fundo `paper`. **Faixa presa à tela** (§7): título por máscara à esquerda e fio de progresso à direita; cards 3:4 com altura de ~58% da tela e micro-rótulo abaixo. Sem contador nem setas — o scroll é o controle.
- Teclado: um card focado fora da tela traz a faixa até ele.
- **Lightbox** em tela cheia sobre `ink`: foto inteira, setas e ←/→, `Esc`, foco preso e devolvido.
- O **split com depoimento** fica fora até existir uma citação real.

## Reel (showcase)

- Capítulo próprio entre a Galeria e o Contato, fundo `ink` com grão — a página "apaga as luzes" como numa sala de projeção.
- Marca de capítulo em `paper`, título "Reel" em itálico grande (máscara), "Vídeo de apresentação do ator" em `muted-paper`.
- Quadro 16:9 de largura total que **se abre** ao entrar na tela (máscara de janela recuada com cantos de 8px até tela cheia; pôster de 115% a 100%), ligado ao scroll.
- Com mouse: o play central dá lugar a um rótulo "▶ ASSISTIR AO REEL" que segue o cursor com mola. Toque e teclado usam o play central.
- Toca num `Dialog`; o `<iframe>` só monta aberto. Sem embed real, o capítulo não existe.

## Contato

- **Tela dividida** sobre `ink`: retrato `gallery-07` em metade da tela no desktop (topo, 4:5, no celular), num quadro próximo da proporção da foto — o rosto nunca é cortado. Entra por cortina e acompanha o scroll com parallax ±6%.
- Na outra metade, ancorados na base: "Contato" em itálico grande (máscara), a declaração em `muted-paper`, o micro-rótulo "PARA PROJETOS E CONTRATAÇÕES" com o e-mail em serifa sublinhada, e Instagram/Empresário em micro-rótulo.

## Footer

- Uma linha em `ink`, continuação do Contato, com fio superior: © ano Lucas Calzoni · crédito do desenvolvedor · "VOLTAR AO TOPO". Canais e navegação não se repetem (já estão no Contato e no menu).

---

# 9. Acessibilidade

- AA em toda combinação; medir, nunca assumir.
- O wordmark gigante é decorativo (`aria-hidden`); o `<h1>` real é texto acessível.
- Vídeo decorativo: `aria-hidden`, `muted`, `playsInline`, sem controles; não carrega informação.
- Menu overlay: foco preso, `Esc`, foco devolvido.
- Faixa horizontal da Galeria operável por teclado (setas) e com rótulos.
- `prefers-reduced-motion` respeitado em tudo (§7). Lenis desligado nesse caso.
- `lang` dinâmico; `alt` descritivo; navegação 100% por teclado.
- **Conteúdo nunca depende de animação para existir.**

---

# 10. Decisões registradas (v3)

| # | Decisão | Motivo |
|---|---|---|
| V3-01 | Hero replica a estrutura da Vonder com vídeo do ator gerado por IA (Veo, a partir de `gallery-01`), editado pelo Lead para começar de perfil e terminar no quadro de referência | Pedido do Lead; material do ator era só fotográfico |
| V3-02 | Wordmark gigante = sobrenome "CALZONI" | Sete letras rendem a mesma escala do "VONDER"; o nome completo em uma linha reduziria a letra pela metade |
| V3-03 | Newsreader mantida como única serifa, agora com 300 e itálico | Análogo livre mais próximo de GT Canon já self-hosted |
| V3-04 | Acento dourado aposentado | A referência é monocromática |
| V3-05 | Performance adiada para segunda etapa | Decisão do Lead: arte primeiro |
| V3-11 | Entrada do nome na Hero (letras subindo de uma linha de horizonte); palavras da declaração partem de 35% (contraste) | Pedido do Lead e avaliação de desempenho, 2026-12-17 |
| V3-10 | Reel sai de Sobre e vira capítulo próprio (showcase escuro) depois da Galeria; capítulos passam a cinco | Teste pedido pelo Lead em 2026-12-17 |
| V3-09 | Reel alinhado à grade do dossiê (coluna de 9) em vez de sangrado; capítulos numerados com marca ornamental, indicador na Navbar e numerais no menu | Pedido do Lead em 2026-12-17: reel "deslocado"; seções divididas e conectadas |
| V3-08 | Revisão minimalista: fundo único `paper` de Sobre a Galeria; bio colada à declaração; reel em destaque de largura total; galeria presa com faixa horizontal; Contato em tela dividida (rosto inteiro); Footer de uma linha | Pedido do Lead em 2026-12-17 |
| V3-07 | Placa de Sobre removida; reel vira teaser de Sobre; Trabalhos sem accordion; split de depoimento adiado até haver citação real | Fidelidade à referência sem inventar conteúdo |
| V3-06 | Hero sem chegada do ator, sem texto sobre ele, enquadramento fechado, "Lucas" sob o "C" com metade do corpo | Revisão do Lead em 2026-12-17: a chegada (scale .76→1) destoava da referência, onde o ator já está em cena |

# 11. O que a v3 revoga da v2

Revogados: "fotografia nunca é animada", "movimento é chegada, nunca ambiente" (substituído por §7), "sem scroll reveal exceto Sobre", "espinha à esquerda obrigatória", teto de 80px do H1, "sem biblioteca de animação", acento único por seção, `brightness-50` na Hero, proibição de numeração/itálico, Hero "congelada", H-01..H-06 e N-01 da tabela de decisões da v2. A v2 permanece no histórico do Git (`8f0bc97`).

Mantidos: originais de `public/assets/images/` intocados; campo ausente não renderiza; padrão `defined | pending`; mecânica de accordion em Trabalhos; lightbox da Galeria; assinatura em Sobre; regras de acessibilidade.
