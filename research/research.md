---
title: "Research"
layout: page
permalink: /research/
description: "Research on radio-frequency fingerprint identification, physical-layer security, wireless key generation, Wi-Fi sensing, and mmWave radar sensing."
---

My research focuses on **wireless security and sensing** for next-generation wireless networks and the Internet of Things (IoT). We use the distinctive characteristics of radio hardware and wireless channels to identify devices, secure communications and sense human activity and changes in the environment.
{: .research-intro}

We combine wireless communications theory, signal processing and machine learning with experiments using software-defined radios, IoT devices, Wi-Fi systems and millimetre-wave radar.
{: .research-intro}

## Wireless Security

<div class="research-grid">

{% include research-card.html
  title="Radio-Frequency Fingerprint Identification"
  id="radio-frequency-fingerprint-identification"
  url="/research/rffi/"
  image="/research/images/research_cards/webp/rffi_card.webp"
  alt="Wi-Fi device identification using time-domain signals captured by a software-defined radio."
  width="1774" height="887" eager=true
  description="Radio-frequency fingerprint identification (RFFI) uses small manufacturing differences in radio hardware to distinguish devices, much like human fingerprints distinguish people. We develop signal processing and deep learning techniques to identify IoT devices from their transmissions."
%}

{% include research-card.html
  title="Key Generation from Wireless Channels"
  id="key-generation-from-wireless-channels"
  url="/research/keygen/"
  image="/research/images/research_cards/webp/keygen_card.webp"
  alt="Two wireless devices deriving a shared secret key from reciprocal channel measurements."
  width="1774" height="887" eager=true
  description="Two devices can use measurements of their shared wireless channel to generate a secret key. We study how to use channel randomness and reciprocity to make key generation practical for IoT devices with limited computing power."
%}

{% include research-card.html
  title="Physical-Layer Authentication"
  id="physical-layer-authentication"
  url="/research/phy-auth/"
  image="/research/images/research_cards/webp/phy_auth_card.webp"
  alt="CSI-based authentication distinguishing a legitimate transmitter from an attacker."
  width="1774" height="887"
  description="Physical-layer authentication uses signal and channel characteristics to verify a transmitter's claimed identity. We investigate how signal processing and deep learning can provide a lightweight way to authenticate wireless devices alongside conventional cryptographic methods."
%}

</div>

## Wireless Sensing

<div class="research-grid">

{% include research-card.html
  title="Wi-Fi Sensing"
  id="wi-fi-sensing"
  url="/research/wifi-sensing/"
  image="/research/images/research_cards/webp/wifi_sensing_card.webp"
  alt="Human activity recognition using Wi-Fi channel state information."
  width="1774" height="887"
  description="People moving through a room change how Wi-Fi signals travel between devices. We use signal processing and deep learning to interpret these changes, recognise activities and gestures, and monitor the environment using Wi-Fi infrastructure."
%}

{% include research-card.html
  title="mmWave Radar Sensing"
  id="mmwave-radar-sensing" legacy_id="mmWave-radar-sensing"
  url="/research/mmwave-radar/"
  image="/research/images/research_cards/webp/mmwave_sensing_card.webp"
  alt="Human activity recognition using mmWave radar and micro-Doppler spectrograms."
  width="1774" height="887"
  description="Millimetre-wave (mmWave) radar uses reflected radio signals to measure distance and velocity. We investigate how radar signal processing and deep learning can detect a person's presence and recognise activities and gestures without requiring wearable sensors."
%}

</div>

## Research Resources

<div class="research-grid research-resources">

{% include research-card.html
  title="Datasets and Code"
  id="datasets-and-code"
  url="/research/dataset-code/"
  image="/research/images/research_cards/webp/dataset_code_card.webp"
  alt="LoRa RF fingerprinting and Wi-Fi authentication datasets and source code."
  width="1774" height="887"
  description="Access public datasets and source code to reproduce our experiments and build on our research in wireless security and sensing."
  action="View Datasets and Code"
%}

{% include research-card.html
  title="Research Demonstrations"
  id="research-demonstrations"
  url="/research-demo/research-demo-main-page/"
  image="/research/images/research_cards/webp/demo_card.webp"
  alt="RF fingerprint identification and wireless secret key generation demonstrations."
  width="1774" height="887"
  description="Watch demonstrations of Wi-Fi and LoRa device identification, wireless key generation and LoRaWAN applications on experimental platforms."
  action="View Demonstrations"
%}

{% include research-card.html
  title="Resources and Facilities"
  id="resources-and-facilities"
  url="/research/resources-and-facilities/"
  image="/research/images/research_cards/webp/resources_card.webp"
  alt="Software-defined radios, IoT devices, radar sensors and GPU computing platforms."
  width="1774" height="887"
  description="Explore our experimental facilities, including software-defined radios, wireless development kits, GPU computing systems, sensing devices and specialist RF measurement equipment."
  action="Explore Facilities"
%}

</div>

<aside class="section-card research-collaboration" aria-labelledby="research-collaboration">
  <h2 id="research-collaboration">Interested in our research?</h2>
  <p>We welcome enquiries about PhD study, research visits and postdoctoral fellowships. Academic and industry partners can <a href="mailto:{{ site.email }}">email me</a> to discuss research collaborations.</p>
  <a href="{{ '/opportunities/' | relative_url }}">Explore Opportunities &rarr;</a>
</aside>

<p class="research-note">Some illustrations on this page were generated using ChatGPT.</p>
