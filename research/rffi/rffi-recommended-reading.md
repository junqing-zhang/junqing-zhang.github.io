---
layout: page
show_last_updated: true
title: "RFFI Recommended Reading List"
description: "Recommended papers, surveys, and learning resources on Radio-Frequency Fingerprint Identification."
permalink: /research/rffi/rffi-recommended-reading/
categories:
  - Research
  - RFFI
tags:
  - RFFI
---

{% include toc %}

## Survey and Tutorial Papers from Our Group

{% bibliography --template recommended --query @article[keywords~=rffi && keywords~=survey] %}


## Technical Papers from Our Group
### LoRa RFFI
{% bibliography --template recommended --query @*[key=shen2022scalable || key=shen2023length || key=shen2023towards || key=shen2024federated || key=shen2021radioj] %}

### Modelling
{% bibliography --template recommended --query @*[key=zhang2021radio] %}

## Tutorial Papers from Other Groups
{% bibliography --template recommended --query @*[key=shamnaz2018deep] %}


