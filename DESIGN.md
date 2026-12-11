---
name: Áurea
description: Clínica de estética fictícia em São Paulo. Luz âmbar de fim de tarde atravessando um cobogó, sobre um fundo escuro e quente.
colors:
  sombra: "#1e120b"
  sombra-2: "#2a1911"
  sombra-3: "#362118"
  terracota: "#7a3b1f"
  ambar: "#e39a3b"
  ambar-claro: "#f0b766"
  luz: "#f6d9a2"
  texto: "#f3e6d3"
  texto-2: "#c9b39a"
  linha: "rgba(246, 217, 162, 0.16)"
  linha-forte: "rgba(246, 217, 162, 0.32)"
  fecho-tinta: "#5a2410"
  fecho-texto: "#4a2614"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Hanken Grotesk, system-ui, sans-serif"
    fontSize: "clamp(52px, 8.4vw, 96px)"
    fontWeight: 300
    lineHeight: 0.95
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Bricolage Grotesque, Hanken Grotesk, system-ui, sans-serif"
    fontSize: "clamp(38px, 5.4vw, 64px)"
    fontWeight: 300
    lineHeight: 1
    letterSpacing: "-0.035em"
  headline-fecho:
    fontFamily: "Bricolage Grotesque, Hanken Grotesk, system-ui, sans-serif"
    fontSize: "clamp(42px, 6.4vw, 84px)"
    fontWeight: 300
    lineHeight: 1
    letterSpacing: "-0.04em"
  figure:
    fontFamily: "Bricolage Grotesque, Hanken Grotesk, system-ui, sans-serif"
    fontSize: "clamp(40px, 5vw, 56px)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.03em"
    fontFeature: "\"tnum\""
  quote:
    fontFamily: "Bricolage Grotesque, Hanken Grotesk, system-ui, sans-serif"
    fontSize: "clamp(24px, 2.6vw, 32px)"
    fontWeight: 300
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Bricolage Grotesque, Hanken Grotesk, system-ui, sans-serif"
    fontSize: "clamp(24px, 2.8vw, 36px)"
    fontWeight: 300
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title-strong:
    fontFamily: "Bricolage Grotesque, Hanken Grotesk, system-ui, sans-serif"
    fontSize: "30px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.02em"
  wordmark:
    fontFamily: "Bricolage Grotesque, Hanken Grotesk, system-ui, sans-serif"
    fontSize: "30px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.03em"
  lead:
    fontFamily: "Hanken Grotesk, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(18px, 1.6vw, 20px)"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Hanken Grotesk, system-ui, -apple-system, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Hanken Grotesk, system-ui, -apple-system, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.6
    fontFeature: "\"tnum\""
  label-sm:
    fontFamily: "Hanken Grotesk, system-ui, -apple-system, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.6
  note:
    fontFamily: "Hanken Grotesk, system-ui, -apple-system, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  foto: "4px"
  campo: "12px"
  folha: "20px"
  pill: "999px"
spacing:
  xs: "8px"
  chip-gap: "10px"
  sm: "16px"
  md: "24px"
  lg: "32px"
  xl: "48px"
  cabeca: "56px"
  gutter: "clamp(20px, 5vw, 56px)"
  secao: "clamp(88px, 11vw, 152px)"
components:
  button-primary:
    backgroundColor: "{colors.ambar}"
    textColor: "{colors.sombra}"
    rounded: "{rounded.pill}"
    padding: "0 26px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.ambar-claro}"
    textColor: "{colors.sombra}"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.texto}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
    height: "44px"
  button-text:
    backgroundColor: "transparent"
    textColor: "{colors.ambar}"
    height: "44px"
  chip-slot:
    backgroundColor: "transparent"
    textColor: "{colors.texto}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "44px"
  chip-slot-hover:
    backgroundColor: "{colors.ambar}"
    textColor: "{colors.sombra}"
  chip-active:
    backgroundColor: "{colors.ambar}"
    textColor: "{colors.sombra}"
    rounded: "{rounded.pill}"
  select:
    backgroundColor: "{colors.sombra}"
    textColor: "{colors.texto}"
    rounded: "{rounded.campo}"
    padding: "0 14px"
    height: "48px"
  dialog-agenda:
    backgroundColor: "{colors.sombra-2}"
    textColor: "{colors.texto}"
    rounded: "{rounded.folha}"
    padding: "40px"
    width: "min(560px, 100% - 24px)"
  notice-error:
    backgroundColor: "rgba(227, 154, 59, 0.12)"
    textColor: "{colors.luz}"
    rounded: "{rounded.campo}"
    padding: "12px 16px"
---

# Design System: Áurea

## Overview

**Creative North Star: "Luz das Cinco"**

Áurea is a room in São Paulo at five in the afternoon: the ground is a dark, warm umber, and the only color in it is amber sunlight falling through a cobogó. Everything on the page either sits in that shade or is touched by that light. The amber is the light, and because it is the light, it is also what you act on: the primary button, the open time slots, the one phrase in each headline that matters.

The world is quiet and unhurried, matching the clinic's "no seu tempo." Type is large and light, with a single heavy amber phrase against it. Structure comes from warm hairlines and open space, never from boxes. The page darkens toward its middle and then closes in full light: the last section inverts to an amber ground, as if the sun finally reached the room.

It deliberately rejects the cream-and-serif spa template it replaced: no beige ground, no italic serif display, no eyebrow labels over every section, no grid of numbered treatment cards, no vanity metric row.

**Key Characteristics:**
- Dark umber ground, amber as the single accent, warm off-white text.
- Cobogó light (a skewed breeze-block grid of light patches) as the one signature, drifting slowly with scroll.
- Light-weight Bricolage Grotesque display against a semibold amber phrase.
- Hairline rules and lists instead of cards.
- Pill-shaped slot chips that make availability feel real and tappable.
- A closing section in full amber light.

## Colors

A one-accent palette: warm shadows from near-black umber to terracotta, and a single amber family that means light.

### Primary
- **Âmbar** (#e39a3b): The light. Primary buttons, open-slot chip borders and fills, the semibold phrase in headlines, durations, timeline dots, `dt` labels, text-link buttons, the middot separators in the hero meta line, and `::selection`.
- **Âmbar Claro** (#f0b766): Hover state of the primary button, focus-visible outline, and the bright top of the closing gradient.
- **Luz** (#f6d9a2): The brightest light, used as text: the price figure, the professional's name, testimonial authors, treatment-name hover, and the error notice text. Hairlines are this color at low alpha.

### Neutral
- **Sombra** (#1e120b): The ground. Page background, text on amber, select field fill, `theme-color`.
- **Sombra 2** (#2a1911): The booking dialog surface; the far end of the photo placeholder.
- **Sombra 3** (#362118): Reserved third step of the shadow ramp.
- **Terracota** (#7a3b1f): Shadow warmth; the scrollbar thumb.
- **Texto** (#f3e6d3): Primary text on the dark ground.
- **Texto 2** (#c9b39a): Secondary text: section intros, nav links, notes, labels, `dd` values.
- **Linha** (rgba(246, 217, 162, 0.16)): Quiet hairlines: header and footer borders, price and quote dividers.
- **Linha Forte** (rgba(246, 217, 162, 0.32)): Structural hairlines: list borders, timeline rule, outline buttons and chips, form fields.

### Closing-light inks
- **Tinta do Fecho** (#5a2410): Inside the amber closing section only: the headline's strong phrase and the contact column headings.
- **Texto do Fecho** (#4a2614): Inside the amber closing section only, re-scoped as `--texto-2`: secondary text and chip day labels.

### Named Rules
**The Only Light Rule.** Amber is the only hue on the page, and it always means light, action, or availability. If something is amber, it is the primary action, an open slot, a duration or time, or the one phrase that carries the headline. Nothing decorative gets a second hue.

**The Full Light Rule.** The closing section inverts to an amber gradient (#f0b766 to #e39a3b to #d98a2c) with Sombra as text. It is done by re-scoping the same tokens (`--linha-forte`, `--texto-2`) inside `.fecho`, not by introducing a new palette.

## Typography

**Display Font:** Bricolage Grotesque (fallback Hanken Grotesk, system-ui), loaded at optical sizes 12–96 and weights 300–600. A grotesque with character, used light and large.
**Body Font:** Hanken Grotesk (fallback system-ui, -apple-system), weights 400 and 600 only. Calm and legible at 17px on a dark ground.

### Hierarchy
- **Display** (300, clamp(52px, 8.4vw, 96px), line-height 0.95, -0.04em, max 9.5ch): The hero headline only.
- **Headline** (300, clamp(38px, 5.4vw, 64px), line-height 1, -0.035em): Section `h2`s. The closing section uses the larger **Headline Fecho** (clamp(42px, 6.4vw, 84px), -0.04em, max 12ch).
- **Figure** (600, clamp(40px, 5vw, 56px), -0.03em, tabular numerals, Luz): The evaluation price.
- **Quote** (300, clamp(24px, 2.6vw, 32px), line-height 1.2): The professional's pull quote.
- **Title** (300, clamp(24px, 2.8vw, 36px), line-height 1.1): Treatment names in the list; timeline step titles run at 30px in the same light weight.
- **Title Strong** (600, 30px, -0.02em, Luz): The professional's name.
- **Wordmark** (600, 30px, 26px on mobile, 24px in the footer, -0.03em, Âmbar): "Áurea".
- **Lead** (400, clamp(18px, 1.6vw, 20px), max 40ch): The hero paragraph.
- **Body** (400, 17px, line-height 1.6): Running text, measured at 32 to 58ch depending on context. Testimonials run at 18px / 1.55.
- **Label** (600, 15px, tabular numerals): Chip times, durations, outline buttons. Nav links use 15px at 400.
- **Label Small** (600, 14px): `dt`, form field labels, legends, closing contact headings.
- **Note** (400, 14px, Texto 2): Disclosures ("Simulação: nada é enviado"), fictional-data labels, helper lines.

### Named Rules
**The Light Against Heavy Rule.** Every display and headline is set at weight 300; the phrase that carries the meaning is wrapped in `<strong>` and set at 600 in Âmbar (Tinta do Fecho on the amber ground). One heavy phrase per heading, never more. No italics.

**The Tabular Time Rule.** Every time, duration, price and hour uses tabular numerals so slot chips and schedules align.

## Layout

A single centered column, `--largura: min(1200px, 100% - 2 * clamp(20px, 5vw, 56px))`. Sections are separated by generous vertical space (clamp(88px, 11vw, 152px)) and no background bands, except the hero (a 200deg gradient from #3a1f13 into Sombra) and the amber closing section.

Section headers use a two-column grid (1.2fr / 1fr, gap 24px 64px, aligned to the bottom) pairing the headline with a short Texto 2 intro, then 56px before content. Content grids are asymmetric: the professional (0.85fr photo / 1fr text), the room (1.4fr photo / 1fr text), FAQ (0.8fr / 1.2fr). The evaluation timeline, testimonials and contact columns are three equal columns.

Breakpoints: at 960px every grid collapses to one column, the nav becomes a toggled dropdown, and the timeline turns vertical with a left rule. At 640px the header compacts to 64px, hero slot chips scroll horizontally edge to edge, the booking dialog becomes a bottom sheet, and a sticky bottom bar holds "Agendar avaliação" plus WhatsApp (body gains 84px bottom padding).

Spacing rhythm in use: 8px and 10px between chips, 16px, 24px, 32px, 48px, 56px under section headers, 64px between major column pairs.

### Named Rules
**The Hairline Rule.** Structure is drawn with warm 1px hairlines (Linha, Linha Forte) and space. Treatments, FAQ, timeline and testimonials are lists divided by rules, never cards with backgrounds or borders on four sides.

## Elevation & Depth

The page is flat; depth comes from light, not shadow. Surfaces are tonal (Sombra, Sombra 2) and the sticky header and mobile bar are translucent Sombra (0.82 and 0.92 alpha) with a 14px backdrop blur.

**Shadow Vocabulary:**
- `0 32px 64px -16px rgba(0, 0, 0, 0.6)`: the booking dialog only, the one surface that floats. Its backdrop is rgba(16, 9, 5, 0.72) with a 4px blur.
- `0 0 0 6px var(--sombra)`: a knockout ring on timeline dots so they cut the rule; not elevation.

### Named Rules
**The Cobogó Rule.** The only luminous effect is the cobogó light: an amber radial gradient (rgba(240, 183, 102, 0.75) to rgba(227, 154, 59, 0.28) to transparent) masked through a repeating breeze-block grid of elliptical holes (mask tile 64px by 104px), blurred 2.4px, skewed -20deg and rotated -8deg like slanting sun. It lives in two places: behind the hero headline (fading to Sombra under the text so the headline stays legible) and in the closing section (a paler rgba(255, 240, 205, 0.85) version). This is intentional and accepted: a detector will flag it as a radial halo, but it is the world's signature light, not a decorative glow. A plain radial glow behind a card, button or heading is not this device and does not belong here.

**The Moving Sun Rule.** The cobogó light drifts with scroll (`--sol`, 0 to 1, translating up to -9%) and enters the hero with a 2.4s left-to-right clip reveal. Under `prefers-reduced-motion` it is static and transitions collapse to 0.01ms.

## Shapes

Two shape families. Everything interactive is a full pill (999px): buttons, outline buttons, chips, the menu toggle; the dialog close button is a 44px circle. Containers are soft rectangles: form fields and the error notice at 12px, the booking dialog at 20px (20px top corners only as a mobile bottom sheet). Photos are nearly square-cornered at 4px, set at fixed aspect ratios (portrait 4:5, room 3:2).

Icons are inline SVG line drawings (stroke 1.6 to 1.8, round caps and joins): a chevron that rotates 180deg when a `details` opens, and a close cross.

## Components

### Buttons
Quiet pills; only one is ever amber-filled in a given view.
- **Primary** (`.botao`): Âmbar fill, Sombra text, 600 16px, min-height 48px, padding 0 26px, pill. Hover to Âmbar Claro; active scales to 0.98. A full-width variant (`.botao-largo`) submits the booking form.
- **Line** (`.botao-linha`): Transparent, 1px Linha Forte border, Texto, 600 15px, min-height 44px, padding 0 20px. Hover brightens the border to Luz with a 6% Luz wash. Used for WhatsApp.
- **Text** (`.botao-texto`): Âmbar 600 16px, underlined at 40% amber with 5px offset; hover makes the underline solid. Used for "Ver todos os horários", per-treatment booking and "Alterar horário".
- **Focus** (all): 2px Âmbar Claro outline, 3px offset; Sombra outline on the amber section.

### Slot chips (signature)
The most characteristic control: availability rendered as tappable pills.
- **Open slot** (`.chip.chip-livre`): Transparent, 1px border at 55% amber, min-height 44px, padding 0 16px, gap 8px between a Texto 2 day label ("qui 11") and a 600 tabular time. Hover fills Âmbar with Sombra text.
- **Selected** (`.chip-ativo`): Âmbar fill and border, Sombra text, 600; `aria-pressed="true"`.
- **Taken / disabled** (`.chip-ocupado`, `:disabled`): 38% opacity, line-through, not-allowed cursor, with an aria-label naming it "ocupado".
- **On the amber section**: Sombra text and a 45% Sombra border; hover inverts to a Sombra fill with Luz text.
- Hero shows 4 slots, the closing section 6; in the dialog, days scroll in a snap rail and hours sit in a 4-column grid (2 on mobile).

### Navigation
Sticky translucent header, 72px tall (64px mobile): amber wordmark left, five Texto 2 links (15px, 44px targets, hover to Texto) pushed right, then the WhatsApp line button. Under 960px a pill "Menu" toggle opens a full-width dropdown of 52px, 20px links divided by Linha.

### Booking dialog (`.agenda`)
A native `<dialog>` on Sombra 2 with a Linha Forte border, 20px radius, 40px padding, the one floating shadow, and a 0.45s rise-in. It holds a service select (48px, 12px radius, Sombra fill), a day rail, an hour grid, an inline error notice (12% amber wash, Luz text, `role="alert"`), and the submit. The confirmation replaces the form, takes focus on its heading, labels itself "(simulação)", and states what a real clinic would do next. Always disclosed as a simulation.

### Lists (treatments, FAQ, timeline)
Treatments are `details` rows between Linha Forte rules: a light Title name, Texto 2 focus line, amber tabular duration and a chevron; open, they show the description beside an amber-`dt` definition list (Indicação, Cuidados) and a text-button to book. FAQ rows use the same pattern at 600 18px. The evaluation timeline is three steps on a Linha Forte rule with 11px amber dots and amber tabular time ranges.

### Photos
Shipped photos, generated by the owner in Higgsfield from `prompts.md` and loaded by glob from `src/assets/`: `luz-detalhe` (5:4 crop of a 4:5 frame, next to the evaluation price), `luz-helena` (4:5, "Quem cuida de você") and `luz-sala` (3:2, the room). Each has an `-800` variant served through `srcset`, and each carries its prompt in a `.json` sidecar. If a file is missing, the slot renders a placeholder at the same aspect ratio: a 160deg gradient from #4a2617 into Sombra 2, crossed by a faint diagonal amber light band and captioned "Foto em produção". Every image must be golden-hour light through a cobogó, warm, and free of rendered text.

## Do's and Don'ts

### Do:
- **Do** keep Âmbar (#e39a3b) as the only accent, reserved for light, primary action, open slots, and times.
- **Do** set headings at weight 300 with one `<strong>` phrase at 600 in Âmbar.
- **Do** divide content with Linha (0.16) and Linha Forte (0.32) hairlines and open space.
- **Do** make every interactive control a pill (999px) with a touch target of at least 44px (48px for primary buttons and selects).
- **Do** use the cobogó light only in the hero and the closing section, and keep it static under reduced motion.
- **Do** use tabular numerals for every time, duration and price.
- **Do** keep simulated booking and fictional data visibly labeled in Note text.

### Don't:
- **Don't** introduce a cream or beige ground, an italic or serif display face, or a second accent hue.
- **Don't** add eyebrow or kicker labels above headings.
- **Don't** build sections from cards; treatments stay a list.
- **Don't** put a plain radial glow behind cards, buttons or text; the only radial light is the masked cobogó.
- **Don't** add shadows to anything but the booking dialog.
- **Don't** put text inside photos or ship AI images with garbled lettering.
- **Don't** show vanity metrics or pressure copy; time slots and price are the proof.
