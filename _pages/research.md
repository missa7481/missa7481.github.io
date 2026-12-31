---
layout: archive
title: "Research"
permalink: /research/
author_profile: true
header:
  og_image: "research/ecdf.png"
---

## Research agenda

<div class="zm-research-intro">How do we know which neighborhoods need help when a disaster strikes? I use satellite images, public accounts and mobility data to study how hazards affect daily life. I build and test AI systems that connect those observations to decisions about evacuation, healthcare access and infrastructure.</div>

## Research highlights

<div class="zm-research-accordions">
  {% for direction in site.data.directions %}
  {% assign projects = site.research | where: "pillar", direction.id | sort: "order_number" %}
  <details class="zm-research-accordion" id="{{ direction.id }}">
    <summary>
      {% include direction-symbol.html id=direction.id %}
      <span class="zm-pillar-copy"><strong>{{ direction.label }}</strong><small>{{ direction.text }}</small></span>
      <span class="zm-pillar-action">{{ projects.size }} projects</span>
    </summary>
    <div class="zm-pillar-projects">{% include research-projects.html projects=projects %}</div>
  </details>
  {% endfor %}
</div>

## Professional service

**Journal reviewer** · Selected journals by field

- **Earth observation and geography** · International Journal of Applied Earth Observation and Geoinformation, Transactions in GIS, Applied Geography.
- **AI and computing** · IEEE Transactions on Computational Social Systems, Information Processing & Management, Natural Language Processing Journal, PeerJ Computer Science.
- **Cities and infrastructure** · Sustainable Cities and Society, Cities, Automation in Construction, Urban Informatics, International Journal of Transportation Science and Technology.
- **Hazards and climate** · International Journal of Disaster Risk Reduction, Climate Risk Management, Natural Hazards Review, Earthquake Spectra, Progress in Disaster Science.

**Conference reviewer** · Transportation Research Board Annual Meeting and the 12th National Conference on Earthquake Engineering.

