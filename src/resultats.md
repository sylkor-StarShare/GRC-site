---
title: "Résultats"
description: "Les résultats de toutes les éditions du Grand Raid des Cathares depuis 2015."
editions:
  - { annee: 2026, affiche: /u/2026/11/Affiche-GRC-2026_-A5-.jpg, lien: "https://grcathares.v3.livetrail.net/fr/2026" }
  - { annee: 2025, affiche: /u/2026/02/Flyers_-A5-.GRC-2025-2160px-726x1024.png, lien: "https://grcathares.v3.livetrail.net/fr/2025" }
  - { annee: 2024, affiche: /u/2026/02/affiche-grc-50-70-2024-vFC-732x1024.jpg, lien: "https://grcathares.v3.livetrail.net/fr/2024" }
  - { annee: 2023, affiche: /u/2026/02/2023-732x1024.jpg, lien: "https://grcathares.v3.livetrail.net/fr/2023" }
  - { annee: 2022, affiche: /u/2026/02/flyer-grc-2022-715x1024.jpg, lien: "https://grcathares.v3.livetrail.net/fr/2022" }
  - { annee: 2021, affiche: /u/2026/11/WhatsApp-Image-2026-11-01-at-16.51.10-732x1024.jpeg, lien: "https://grcathares.v3.livetrail.net/fr/2021" }
  - { annee: 2020, affiche: /u/2026/11/WhatsApp-Image-2026-11-01-at-16.49.11-1024x724.jpeg }
  - { annee: 2019, affiche: /u/2026/11/WhatsApp-Image-2026-11-01-at-16.38.18-709x1024.jpeg, lien: "https://livetrail.net/histo/grcathares_2019" }
  - { annee: 2018, affiche: /u/2026/11/WhatsApp-Image-2026-11-01-at-16.42.56.jpeg }
  - { annee: 2017, affiche: /u/2026/11/WhatsApp-Image-2026-11-01-at-16.39.36-726x1024.jpeg }
  - { annee: 2016, affiche: /u/2026/11/WhatsApp-Image-2026-11-01-at-16.40.38-685x1024.jpeg }
  - { annee: 2015, affiche: /u/2026/11/WhatsApp-Image-2026-11-01-at-16.41.07-721x1024.jpeg }
---

Cliquez sur une affiche pour voir les résultats complets de l'édition sur Livetrail. Les résultats course par course (PDF) sont aussi sur la page de chaque course.

<div class="affiches">
{%- for e in editions %}
<figure>{% if e.lien %}<a href="{{ e.lien }}">{% endif %}<img src="{{ e.affiche }}" alt="Affiche de l'édition {{ e.annee }}" loading="lazy">{% if e.lien %}</a>{% endif %}<figcaption>Édition {{ e.annee }}</figcaption></figure>
{%- endfor %}
</div>
