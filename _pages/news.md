---
layout: page
title: "News"
permalink: /news/
---

{% if site.data.news.size > 0 %}
<div class="news-archive">
  <div class="news-filters" role="group" aria-label="Filter news by category" hidden>
    <button type="button" data-filter="" aria-pressed="true">All <small>({{ site.data.news.size }})</small></button>
    {% for category in site.data.news_categories %}
      {% assign count = site.data.news | where: "category", category.id | size %}
      {% if count > 0 %}
    <button type="button" data-filter="{{ category.id | escape }}" aria-pressed="false">{{ category.label | escape }} <small>({{ count }})</small></button>
      {% endif %}
    {% endfor %}
  </div>
  <div class="news-status" role="status" aria-atomic="true"></div>
  {% include news-list.html group_by_year=true show_categories=true %}
</div>
<script src="{{ '/assets/js/news.js' | relative_url }}" defer></script>
{% endif %}
