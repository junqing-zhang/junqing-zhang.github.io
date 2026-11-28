---
layout: page
title: 'Resources for Wi-Fi'
show_last_updated: true
permalink: /resources/wireless/wifi/
categories:
  - Resources
  - Wireless  
  - Internet of Things
tags:
  - Wi-Fi
---

IEEE 802.11, commonly known as Wi-Fi, is one of the most widely deployed wireless technologies in the world and is integrated into virtually all modern laptops, smartphones, and tablets. Its ubiquity, low cost, and accessibility have made Wi-Fi not only a cornerstone of everyday connectivity but also an attractive platform for academic and industrial research.

Over the past decade, the widespread availability of Wi-Fi hardware has driven significant advances in areas such as indoor localization, wireless security, human sensing, channel measurement, and device identification. These research efforts have produced numerous innovative techniques and practical applications, further expanding the capabilities of Wi-Fi beyond traditional data communications.

For researchers and students entering this field, selecting suitable hardware and software platforms can be challenging due to the diverse range of available devices, chipsets, development tools, and open-source frameworks. This article provides an overview of useful Wi-Fi research resources, highlighting key hardware platforms and software tools that can support experimentation, prototyping, and development in wireless networking and sensing research.


Strictly speaking, IEEE 802.11 is the standard by IEEE and Wi-Fi is a trademark of the [Wi-Fi alliance](https://www.wi-fi.org/){:target="_blank"}. However, they are used interchangably in this post.

{% include toc title="On this page" %}

## Standard
The IEEE 802.11 standard defines the Physical (PHY) layer and Medium Access Control (MAC) layer protocols that underpin Wi-Fi communications. Since its initial release in 1997, the standard has evolved through numerous amendments, introducing enhancements in data rates, spectrum utilization, reliability, security, and application support. A comprehensive list of IEEE 802.11 amendments and their key features can be found on [wikipedia](https://en.wikipedia.org/wiki/IEEE_802.11){:target="_blank"}.

## PHY Layer
The evolution of Wi-Fi has been driven largely by a series of PHY-layer amendments aimed at increasing data rates, improving spectral efficiency, and supporting a growing number of users and applications. Key milestones include IEEE 802.11b (1999), which employed Direct Sequence Spread Spectrum (DSSS) in the 2.4 GHz band; IEEE 802.11a (1999), which introduced Orthogonal Frequency Division Multiplexing (OFDM) in the 5 GHz band; and IEEE 802.11g (2003), which brought OFDM to the 2.4 GHz band while maintaining backward compatibility with 802.11b devices.

Subsequent generations focused on improving throughput through advanced antenna technologies. IEEE 802.11n (2009) introduced Multiple-Input Multiple-Output (MIMO) techniques and was marketed as High Throughput (HT) Wi-Fi. IEEE 802.11ac (2013) further enhanced performance with wider channel bandwidths, higher-order modulation schemes, and multi-user MIMO, earning the designation Very High Throughput (VHT). More recently, IEEE 802.11ax (Wi-Fi 6), standardized in 2020, introduced technologies such as Orthogonal Frequency Division Multiple Access (OFDMA), uplink and downlink multi-user MIMO, and improved scheduling mechanisms to deliver High Efficiency (HE) operation, particularly in dense deployment scenarios.

| Protocol Version | Release Year | Radio Band | PHY Technology | Max Spatial Streams | Channel Bandwidth (MHz) | Maximum Data Rate |
|-----------------|-------------|------------|----------------|---------------------|------------------------|------------------|
| 802.11b | 1999 | 2.4 GHz | DSSS / CCK | 1 | 20 | 11 Mbps |
| 802.11a | 1999 | 5 GHz | OFDM | 1 | 20 | 54 Mbps |
| 802.11g | 2003 | 2.4 GHz | OFDM | 1 | 20 | 54 Mbps |
| 802.11n (HT) | 2009 | 2.4 & 5 GHz | MIMO-OFDM | 4 | 20, 40 | 600 Mbps |
| 802.11ac (VHT) | 2013 | 5 GHz | MU-MIMO OFDM, Beamforming | 8 | 20, 40, 80, 160 | 6.93 Gbps |
| 802.11ax (HE / Wi-Fi 6) | 2020 | 2.4 & 5 GHz | OFDMA, MU-MIMO, Beamforming | 8 | 20, 40, 80, 160 | 9.6 Gbps |

802.11ax was later extended to 6 GHz operation through Wi-Fi 6E.

Orthogonal Frequency-Division Multiplexing (OFDM) is one of the most important physical-layer technologies in modern Wi-Fi systems.
* [802.11 OFDM Overview](http://rfmw.em.keysight.com/wireless/helpfiles/89600B/WebHelp/Subsystems/wlan-ofdm/content/ofdm_80211-overview.htm){:target="_blank"}
* [Concepts of Orthogonal Frequency Division Multiplexing (OFDM) and 802.11 WLAN](http://rfmw.em.keysight.com/wireless/helpfiles/89600B/WebHelp/Subsystems/wlan-ofdm/content/ofdm_basicprinciplesoverview.htm){:target="_blank"}

IEEE 802.11 OFDM Receiver Design
* See [Performance Assessment of IEEE 802.11p with an Open Source SDR-Based Prototype](https://ieeexplore.ieee.org/document/8031977){:target="_blank"} for receiver design details, including time synchronisation, frequency-offset estimation, and channel estimation.
* Check [OpenOFDM](https://openofdm.readthedocs.io/en/latest/overview.html){:target="_blank"} about the receiver algorithms (FPGA Verilog Design).


<br />
<img align="center" width="1000" src="/resources/wireless/images/wifi/HTMIMOPERDiagram.png" alt="Wi-Fi MIMO-OFDM transmitter, channel, and receiver processing chain" height="368">
<br />
Source: [https://uk.mathworks.com/help/wlan/ug/802-11n-packet-error-rate-simulation-for-2x2-tgn-channel.html](https://uk.mathworks.com/help/wlan/ug/802-11n-packet-error-rate-simulation-for-2x2-tgn-channel.html){:target="_blank"} 



## MAC Layer
Visit [Wi-Fi operating modes](/resources/wireless/wifi-modes/){:target="_blank"} for different Wi-Fi modes, including AP, station, and monitor.

Wi-Fi use CSMA/CA as the MAC layer protocol.

Frame Types
* Control frames
* Management frames
* Data frames

[How 802.11 Wireless Works](https://docs.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2003/cc757419(v=ws.10)){:target="_blank"}
[802.11 Association Process Explained](https://documentation.meraki.com/MR/WiFi_Basics_and_Best_Practices/802.11_Association_Process_Explained){:target="_blank"}

[802.11 Wi-Fi Connection/Disconnection process](https://community.nxp.com/t5/Wireless-Connectivity-Knowledge/802-11-Wi-Fi-Connection-Disconnection-process/ta-p/1121148){:target="_blank"}

[802.11 Wi-Fi Security Concepts](https://community.nxp.com/t5/Wireless-Connectivity-Knowledge/802-11-Wi-Fi-Security-Concepts/ta-p/1163551){:target="_blank"}



## Reading Materials
* Book - [Next Generation Wireless LANs: 802.11n and 802.11ac](https://www.amazon.co.uk/Next-Generation-Wireless-LANs-802-11ac/dp/1107016762){:target="_blank"}
* [[802.11] Wi-Fi Basic concepts](https://community.nxp.com/t5/Wi-Fi-Bluetooth-802-15-4/802-11-Wi-Fi-Basic-concepts/ta-p/1124409){:target="_blank"}


Return to the Main Page of [Wireless Communication Technologies](/resources/wireless/) or [Wi-Fi](/resources/wireless/#wi-fi).
