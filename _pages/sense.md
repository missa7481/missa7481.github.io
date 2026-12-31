---
layout: archive
permalink: /research/sense/
title: "Sense"
author_profile: true
---

<p class="zm-research-intro">I compare satellite observations with reports from people on the ground to measure environmental change and community response, especially where observations are sparse.</p>

{% assign projects = site.research | where: "pillar", "sense" | sort: "order_number" %}
{% include research-projects.html projects=projects %}

[All research directions](/research/)
