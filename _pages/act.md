---
layout: archive
permalink: /research/act/
title: "Act"
author_profile: true
---

<p class="zm-research-intro">I use models of behavior, mobility and infrastructure to identify gaps in access and test decisions about public services and safety.</p>

{% assign projects = site.research | where: "pillar", "act" | sort: "order_number" %}
{% include research-projects.html projects=projects %}

[All research directions](/research/)
