# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Portfolio piece presenting a fictional aesthetics clinic, "Áurea", in São Paulo (pt-BR). The visitor it simulates: a woman roughly 30–50, often on her phone, weighing a first facial or body treatment. Before booking she needs to know three things: is it safe, who will treat her, and what it costs. Secondary audience: people reviewing the portfolio (recruiters, clients), who judge the craft.

## Product Purpose
A one-page landing site that turns a first-time visitor into a booked first evaluation (Avaliação Estética Individual, 40 min). Success: the offer, who provides it, the price, and the booking action are all clear within seconds on mobile, and the booking simulation behaves like a real one.

## Positioning
"Sua beleza, no seu tempo." An unhurried, honest clinic: a 40-minute evaluation with no pressure to buy packages, and treatment recommended only when it makes sense. Every treatment starts with listening.

## Operating Context
Visitors arrive on mobile from Instagram or Google. In Brazil, booking is expected through WhatsApp. Opening hours: Monday–Friday 09h–19h, Saturday 09h–14h, closed on Sunday.

## Capabilities and Constraints
- Vite + React 19, deployed to GitHub Pages (`base: /Projeto-Estetica/`, build output in `docs/`).
- Booking is a local simulation only: nothing is sent and no reservation is created. This must stay visibly disclosed.
- Treatments: Limpeza Facial Botânica (60 min), Drenagem & Escultura Manual (75 min), Revitalização & Firmeza Facial (50 min, radiofrequency), Avaliação Estética Individual (40 min).

## Brand Commitments
- Name: Áurea, Clínica de Estética.
- Voice: calm, honest, unhurried, pt-BR. Key phrases: "no seu tempo", "sem pressa", "sem empurrar pacotes".

## Evidence on Hand
- All data is fictional (portfolio demo). Plausible illustrative data is allowed (professional, credentials, evaluation price, example WhatsApp, testimonials), as long as the site labels it fictional.
- Images: the current `src/assets/*.webp` are low-res crops from an AI mockup (`estetica.jpeg`) with garbled text. They are being replaced with new images the owner generates in Higgsfield.

## Product Principles
1. Answer before asking: safety, who treats her, and price come before the request to book.
2. Honesty is the differentiator: no vanity metrics and no pressure tactics.
3. Evaluation first: a first-time visitor books the evaluation, not a procedure.
4. Mobile is the primary context.

## Accessibility & Inclusion
WCAG AA contrast, visible keyboard focus, touch targets of at least 44px, and respect for prefers-reduced-motion.
