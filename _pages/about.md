---
permalink: /
title: "About me"
excerpt: "Zihui Ma researches geospatial AI, disaster resilience and infrastructure at Emory, UMD and NYU."
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

<section class="zm-hero">
  <p class="zm-appointment">I’m a <strong>Postdoctoral Fellow</strong> at Emory University and a <strong>Postdoctoral Research Associate</strong> at the University of Maryland. I’m also an affiliated researcher at New York University, where I was a Faculty Fellow at the Center for Urban Science and Progress.</p>
  <div class="zm-landscape">
    <canvas id="zm-terrain" aria-hidden="true"></canvas>
    <div class="zm-statement">
      <p class="zm-slogan">Building intelligence for cities under pressure.</p>
      <p>I build geospatial AI models that combine satellite imagery, travel patterns and local reports to find communities that citywide disaster assessments miss.</p>
      <div class="zm-actions"><a class="zm-primary" href="/research/">Explore research</a><a href="/publications/">Publications</a></div>
    </div>
  </div>
</section>
<script defer src="/assets/js/terrain.js"></script>

<div class="zm-focus-grid">
  {% for direction in site.data.directions %}
  <a class="zm-direction" href="/research/{{ direction.id }}/">
    {% include direction-symbol.html id=direction.id %}
    <h3>{{ direction.label }}</h3>
    <p>{{ direction.text }}</p>
  </a>
  {% endfor %}
</div>

## Recent work

<div class="zm-recent">
  <a href="/research/habitat_mapping/"><span>NASA · Emory</span><strong>Mapping mosquito habitats with satellites and citizen science</strong></a>
  <a href="/research/geospatial_llm_agents/"><span>EMNLP Findings 2026</span><strong>Giving AI agents local context for wildfire response</strong></a>
  <a href="/research/land_surface_temperature/"><span>SDM 2026</span><strong>Reconstructing fine-scale heat patterns from space</strong></a>
  <a href="/research/semantic_digital_twins/"><span>AAAI 2026</span><strong>Testing wind farm designs with semantic digital twins</strong></a>
  <a href="/research/hurricane_healthcare_accessibility/"><span>Risk Analysis 2026</span><strong>Who could still travel after Hurricane Helene?</strong></a>
</div>

## Background

I earned my Ph.D. in Civil Engineering at the University of Maryland in 2024. My dissertation examined how wildfire warnings and community concerns spread online. My current [research](/research/) connects that work with Earth observation, language models and infrastructure planning, with [support](/funds/) from NASA and the U.S. Department of Defense.

## Awards and honors

- **2026** · STEM Teaching Fellowship ($1,500), Emory School of Medicine.
- **2025** · Selected as NYU’s candidate for the 2026 Blavatnik Regional Awards for Young Scientists.
- **2024** · Arthur M. Wellington Prize and Thomas Fitch Rowland Prize, ASCE.
- **2022** · Future Faculty Fellowship ($2,500 in travel support), University of Maryland.
- **2015** · Undergraduate Seismic Design Competition (28th place), Earthquake Engineering Research Institute.
- **2013** · First-class Foreign Exchange Scholarship (¥30,000), Zhejiang University of Science and Technology.


