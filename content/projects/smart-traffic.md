---
title: Smart Traffic Management
headline: "Smart Traffic: deciding which approach gets green"
description: AI-controlled signals adapt green time to queue density and give approaching ambulances priority.
category: Intelligent transport
order: 1
featured: true
visual: traffic
tags: [YOLOv10, AWS IoT Core, ESP32]
links:
  - { label: Traffic optimizer, url: "https://github.com/Sriram484/InnoMinds_Traffic_Optimizer" }
---
## One intersection, two decisions

Five vehicles on one approach can get the same green time as a hundred on another. Our team designed a controller that could give a longer queue more time to clear. An approaching ambulance changed the decision: even a lightly used approach could take priority.

## From camera to green light

1. **Observe the intersection.** Cameras captured traffic and AWS Kinesis Video Streams carried the video. Our Python pipeline used YOLOv10 to detect vehicles, estimate density on each approach, and identify emergency vehicles.
2. **Choose the signal timing.** Reinforcement learning adapted green-light durations as queues changed. When the system detected an ambulance, it could prioritize the signals along its route.
3. **Apply the decision.** Python and Node.js services communicated with ESP32 signal controllers over MQTT through AWS IoT Core. The controllers changed the physical lights. The project hardware also included Raspberry Pi.

## Traffic authority dashboard

We built a role-based dashboard in React and Material UI. Operators could monitor conditions, receive disruption alerts, and override an automated signal decision when necessary.

## Reported project results

Our project evaluation reported **up to 25% less vehicle waiting time** and **up to 70% less emergency vehicle delay**. The intersection replay illustrates the decision sequence using a scripted scenario.
