---
layout: page
research_section: rffi
title: "Publication (By Topics) - RFFI @ University of Liverpool"
description: "Publications by topic from the University of Liverpool on Radio-Frequency Fingerprint Identification."
permalink: /research/rffi/rffi-pub-topics/
show_last_updated: true
toc: true
categories:
  - Research
  - RFFI
tags:
  - RFFI
---

{% include research-nav.html section="rffi" %}

{% include toc title="On this page" %}

<input type="text" class="pub-search" id="pubSearch" placeholder="Filter by title, author, or year...">


## Survey/Tutorial
<div class="section-card pub-list">

{% bibliography --file my-publications --query @article[keywords~=rffi && keywords~=survey] %}

</div>


## Wi-Fi RFFI
<div class="section-card pub-list">

<h3>Refereed Jounal Articles</h3>
{% bibliography --file my-publications --query @article[keywords~=rffi && keywords~=wifi] %}

<h3>Refereed Conference Proceedings</h3>

{% bibliography --file my-publications --query @inproceedings[keywords~=rffi && keywords~=wifi] %}


</div>


## LoRa RFFI
<div class="section-card pub-list">

<h3>Refereed Jounal Articles</h3>
{% bibliography --file my-publications --query @article[keywords~=rffi && keywords~=lora] %}

<h3>Refereed Conference Proceedings</h3>

{% bibliography --file my-publications --query @inproceedings[keywords~=rffi && keywords~=lora] %}


</div>



## BLE RFFI
<div class="section-card pub-list">

<h3>Refereed Jounal Articles</h3>
{% bibliography --file my-publications --query @article[keywords~=rffi && keywords~=ble] %}

<h3>Refereed Conference Proceedings</h3>

{% bibliography --file my-publications --query @inproceedings[keywords~=rffi && keywords~=ble] %}



</div>


## ZigBee RFFI
<div class="section-card pub-list">

<h3>Refereed Jounal Articles</h3>
{% bibliography --file my-publications --query @article[keywords~=rffi && keywords~=zigbee] %}

<h3>Refereed Conference Proceedings</h3>

{% bibliography --file my-publications --query @inproceedings[keywords~=rffi && keywords~=zigbee] %}

</div>


## LTE RFFI
<div class="section-card pub-list">

<h3>Refereed Jounal Articles</h3>
{% bibliography --file my-publications --query @article[keywords~=rffi && keywords~=lte] %}

<h3>Refereed Conference Proceedings</h3>

{% bibliography --file my-publications --query @inproceedings[keywords~=rffi && keywords~=lte] %}


</div>


## Power Amplifier
**Journal**
{% bibliography --file my-publications --query @*[key=li2025rffi || key=li2024puf || key=li2022radio] %}

**Conference**
{% bibliography --file my-publications --query @*[key=li2021power] %}

## Attack
**Journal**
{% bibliography --file my-publications --query @*[key=ma2025adversarial || key=zhao2025unveiling || key=zhao2024tmc] %}

**Conference**
{% bibliography --file my-publications --query @*[key=zhao2025protocol || key=zhao2024explanation || key=ma2023whitebox || key=xu2022colluding] %}

## Modelling
{% bibliography --file my-publications --query @*[key=zhang2021radio] %}

## Others
**Journal Article**
{% bibliography --file my-publications --query @*[key=xing2020design] %}

**Conference Paper**
{% bibliography --file my-publications --query @*[key=an2024lora || key=zhang2023federated || key=luo2023relative] %}



