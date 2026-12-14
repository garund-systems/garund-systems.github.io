---
layout: post
lang: en
ref: linux-network-diagnostics
tipo: blog
title: "Linux Network Diagnostics: Essential Commands to Detect Bottlenecks"
excerpt: "Practical guide to mtr, ss, dig, and tcpdump for isolating connectivity, DNS, and latency issues in seconds."
author: "GARUND SYSTEMS"
date: 2026-12-08
categories: [telecommunications, systems]
---

When a network link becomes intermittent or a service stops responding, having a structured diagnostic workflow keeps you from wasting time guessing the root cause.

## 1. Hop-by-Hop Latency and Packet Loss (`mtr`)

Unlike running `ping` or `traceroute` separately, `mtr` combines both in real time:

```bash
mtr -rwzbc 50 1.1.1.1
```

## 2. Open Ports and Active Sockets (`ss`)

The modern replacement for `netstat` to verify which process is listening on each port:

```bash
sudo ss -tulpn
```

## 3. Direct DNS Resolution (`dig`)

Check whether a delay originates from the configured DNS server or from the destination:

```bash
dig +stats @1.1.1.1 github.com A
```

> **Tip:** Always document a baseline latency profile for your links during normal operating hours so you can quickly compare against it when an incident occurs.
