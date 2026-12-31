---
layout: archive
permalink: /research/reason/
title: "Reason"
author_profile: true
---

<p class="zm-research-intro">I study what language models can learn from maps, simulations and planning documents, and how to trace their answers back to the evidence.</p>

{% assign projects = site.research | where: "pillar", "reason" | sort: "order_number" %}
{% include research-projects.html projects=projects %}

[All research directions](/research/)
