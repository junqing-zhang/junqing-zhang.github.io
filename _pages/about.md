---
layout: homelay
permalink: /
title: "About Me"
excerpt: "About me"
description: "Dr Junqing Zhang is a Reader at the University of Liverpool researching wireless security, physical-layer security, RF fingerprinting, and wireless sensing."
---

Junqing Zhang is a Reader (Associate Professor) in the School of Computer Science and Informatics at the University of Liverpool, UK. He received his PhD from Queen’s University Belfast in 2016. His research focuses on **wireless security and sensing**, with particular interests in radio-frequency fingerprint identification, physical-layer authentication, secret key generation, Wi-Fi sensing and mmWave radar sensing.

His research combines wireless communications, signal processing and machine learning, with a strong emphasis on **experimental validation using software-defined radios and commercial wireless devices**. He has published more than 100 research papers and serves as a Senior Area Editor for *IEEE Transactions on Information Forensics and Security* and an Associate Editor for *IEEE Transactions on Mobile Computing*.

{% include announcements.html %}

{% if site.data.news.size > 0 %}
<section aria-labelledby="recent-news">
  <h2 id="recent-news">Recent News</h2>
  {% include news-list.html limit=5 %}
  <p class="home-action"><a href="{{ '/news/' | relative_url }}">View All News &rarr;</a></p>
</section>
{% endif %}

<!-- home-full-width -->

## Research Areas

My research focuses on developing practical wireless security and sensing solutions for next-generation wireless and Internet of Things (IoT) systems.

<div class="research-grid">
  <article class="research-card">
    <img class="research-thumb" src="{{ '/research/images/research_cards/webp/wireless_security_card.webp' | relative_url }}"
         alt="Wireless security research covering RF fingerprinting, key generation and physical-layer authentication" width="1774" height="887">
    <div class="research-body">
      <h3 class="research-title">Wireless Security</h3>
      <ul class="home-topics">
        <li><a href="{{ '/research/rffi/' | relative_url }}">Radio-Frequency Fingerprint Identification</a></li>
        <li><a href="{{ '/research/keygen/' | relative_url }}">Key Generation from Wireless Channels</a></li>
        <li><a href="{{ '/research/phy-auth/' | relative_url }}">Physical-Layer Authentication</a></li>
      </ul>
    </div>
  </article>
  <article class="research-card">
    <img class="research-thumb" src="{{ '/research/images/research_cards/webp/wireless_sensing_card.webp' | relative_url }}"
         alt="Wireless sensing research covering Wi-Fi sensing and millimetre-wave radar sensing" width="1774" height="887">
    <div class="research-body">
      <h3 class="research-title">Wireless Sensing</h3>
      <ul class="home-topics">
        <li><a href="{{ '/research/wifi-sensing/' | relative_url }}">Wi-Fi Sensing</a></li>
        <li><a href="{{ '/research/mmwave-radar/' | relative_url }}">mmWave Radar Sensing</a></li>
      </ul>
    </div>
  </article>
</div>

<p class="home-action"><a href="{{ '/research/' | relative_url }}">Explore Our Research &rarr;</a></p>

{% capture selected %}{% bibliography --file my-publications --query @*[selected=true] %}{% endcapture %}
{% if selected contains "pub-entry" %}
## Selected Publications

<div class="section-card selected-pubs" markdown="0">
{{ selected }}
<p class="home-action"><a href="{{ '/publications' | relative_url }}">View All Publications &rarr;</a></p>
</div>
{% endif %}

<div class="research-grid home-resources">

{% include research-card.html
  title="Datasets & Code"
  id="datasets--code"
  url="/research/dataset-code/"
  image="/research/images/research_cards/webp/dataset_code_card.webp"
  alt="LoRa RF fingerprinting and Wi-Fi authentication datasets and source code."
  width="1774" height="887"
  description="We make selected research datasets, source code and experimental resources publicly available to support reproducible research."
  action="Explore Datasets &amp; Code"
%}

{% include research-card.html
  title="Research Demonstrations"
  id="research-demonstration"
  url="/research-demo/research-demo-main-page/"
  image="/research/images/research_cards/webp/demo_card.webp"
  alt="RF fingerprint identification and wireless secret key generation demonstrations."
  width="1774" height="887"
  description="Discover our experimental prototypes and demonstrations of wireless security technologies, including radio-frequency fingerprint identification and secret key generation."
  action="View Research Demonstrations"
%}

</div>

## Contact
Email: junqing.zhang at liverpool.ac.uk  
Web: [https://www.liverpool.ac.uk/people/junqing-zhang](https://www.liverpool.ac.uk/people/junqing-zhang){:target="_blank"} <br>
Tel: 0151 79 57790  
[School of Computer Science and Informatics](https://www.liverpool.ac.uk/computer-science-and-informatics/){:target="_blank"} <br>
University of Liverpool  
Liverpool, L69 3DR  
United Kingdom
