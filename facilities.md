---
layout: research-projects
title_key: facilities
description_key: facilities_description
permalink: /facilities/
hero_eyebrow_key: facilities_hero_eyebrow
hero_description_key: facilities_hero_description
photo_viewer: true
---
{% include research-facilities.html %}

<section class="section" id="platforms" aria-labelledby="platforms-title">
  <div class="container">
    <div class="section-head"><div><h2 id="platforms-title">{{ page.t.platforms | escape }}</h2></div></div>
    <ul class="platform-plaques" role="list">
      {% for plaque in site.data[page.locale].platform_plaques %}
        {% assign image_url = plaque.image | relative_url %}
        {% assign lead = plaque.lead | strip %}
        <li>
          <a href="{{ image_url | escape }}" data-zoom aria-label="{{ page.t.enlarge_plaque | escape }} {{ plaque.name | escape }}">
            <img loading="lazy" src="{{ image_url | escape }}" alt="{{ page.t.plaque | escape }} {{ plaque.name | escape }}">
          </a>
          <h3>{{ plaque.name | escape }}</h3>
          {% if lead != '' %}<p>{{ page.t.lab_director | escape }} · {{ lead | escape }}</p>{% endif %}
        </li>
      {% endfor %}
    </ul>
    {% if site.data[page.locale].core_members.size > 0 %}
      <section class="core-team" aria-labelledby="core-team-title">
        <h3 class="exchange-heading" id="core-team-title">{{ page.t.core_team | escape }}</h3>
        <ul class="core-team-list" role="list">
          {% for member in site.data[page.locale].core_members %}
            <li>
              <a {% include link-attributes.html url=member.homepage %}>
                <span class="core-team-name"><strong>{{ member.name | escape }}</strong> {{ member.title | escape }}</span>
                <span class="core-team-field">{{ member.field | escape }}</span>
              </a>
            </li>
          {% endfor %}
        </ul>
      </section>
    {% endif %}
  </div>
</section>

<a class="legacy-link" id="partners" href="{{ '/collaboration/' | prepend: page.prefix | relative_url }}">{{ page.t.collaboration | escape }}</a>
