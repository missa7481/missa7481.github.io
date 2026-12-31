---
layout: archive
title: "Publications"
permalink: /publications/
author_profile: true
---

## Selected AI Conference Papers

{% assign ai_conferences = site.publications | where: "pub_type", "ai_conference" | where: "conference_status", "accepted" | sort: "display_order" %}
<div class="zm-ai-pub-grid">
{% for post in ai_conferences %}
  <article class="zm-ai-pub-card">
    <div class="zm-ai-pub-meta">
      <span>{{ post.venue_short | escape }}</span>
      <time datetime="{{ post.date | date: '%Y' }}">{{ post.date | date: "%Y" }}</time>
    </div>
    <h3><a href="{{ post.link }}">{{ post.title | escape }}</a></h3>
    <p class="zm-pub-authors">{{ post.authors | escape | replace: "Ma, Z.", "<strong>Ma, Z.</strong>" }}{% if post.equal_contribution %} <small>† Equal contribution</small>{% endif %}</p>
    <p>{{ post.card_summary | escape }}</p>
    <div class="zm-ai-links">
      <a class="zm-ai-paper-link" href="{{ post.link }}" aria-label="Paper: {{ post.title | escape }}">Paper</a>
      {% if post.paperurl %}<a class="zm-ai-paper-link" href="{{ post.paperurl | relative_url }}" aria-label="PDF: {{ post.title | escape }}">PDF</a>{% endif %}
      {% if post.preprint %}<a class="zm-ai-paper-link" href="{{ post.preprint }}" aria-label="Preprint: {{ post.title | escape }}">arXiv</a>{% endif %}
      {% if post.code %}<a class="zm-ai-paper-link" href="{{ post.code }}" aria-label="Code: {{ post.title | escape }}">Code</a>{% endif %}
    </div>
  </article>
{% endfor %}
</div>

## Peer-Reviewed Journal Articles

{% assign journals = site.publications | where: "pub_type", "journal" | sort: "date" | reverse %}
{% assign journal_years = journals | group_by_exp: "post", "post.date | date: '%Y'" %}
<div class="zm-journal-years">
{% for year in journal_years %}
  <details class="zm-journal-year"{% if forloop.first %} open{% endif %}>
    <summary>
      <span class="zm-journal-year-label">{{ year.name }}</span>
      <span class="zm-journal-count">{{ year.items | size }} {% if year.items.size == 1 %}article{% else %}articles{% endif %}</span>
      <span class="zm-journal-toggle" aria-hidden="true"></span>
    </summary>
    <ol class="zm-journal-list">
    {% for post in year.items %}
      <li>
        <h3><a href="{{ post.link }}">{{ post.title | escape }}</a></h3>
        <div class="zm-journal-citation">
          {{ post.authors | escape | replace: "Ma, Z.", "<strong>Ma, Z.</strong>" }}{% if post.corresponding_author %} <small>* Corresponding author</small>{% endif %}<br>
          <i>{{ post.venue | escape }}</i>{% if post.journal_info %}, {{ post.journal_info | escape }}{% endif %}
          · <a href="{{ post.link }}" aria-label="DOI: {{ post.title | escape }}">DOI</a>
        </div>
      </li>
    {% endfor %}
    </ol>
  </details>
{% endfor %}
</div>

{% if site.author.googlescholar %}
<p class="zm-section-note">See all publications on <a href="{{ site.author.googlescholar | escape }}">Google Scholar</a>.</p>
{% endif %}
