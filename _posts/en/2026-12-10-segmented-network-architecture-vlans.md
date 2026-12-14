---
layout: post
lang: en
ref: vlan-segmented-network
tipo: proyecto
estado: "Completed"
title: "Designing a Segmented Network with VLANs for Multi-Device Environments"
excerpt: "How to separate management traffic, PoE cameras, and critical equipment to improve security and performance on your local network."
author: "GARUND SYSTEMS"
date: 2026-12-10
categories: [telecommunications, infrastructure]
---

When a local network grows without segmentation, any broadcast storm, switching loop, or compromised device impacts the entire operation. At **GARUND SYSTEMS**, we apply **VLAN (IEEE 802.1Q)** segmentation as a baseline standard in every infrastructure project.

## Recommended Addressing Plan

A clear layout simplifies troubleshooting and firewall rule enforcement:

| VLAN ID | Name | Subnet | Primary Use |
| :--- | :--- | :--- | :--- |
| `10` | MGMT | `10.10.10.0/24` | Management of switches, APs, and servers |
| `20` | CORP | `10.10.20.0/24` | Workstations and internal users |
| `30` | CCTV-POE | `10.10.30.0/24` | PoE IP cameras and NVR recorders (no internet access) |
| `40` | GUEST | `10.10.40.0/24` | Isolated Wi-Fi network for visitors |

## Managed Switch Configuration Example (CLI)

```bash
configure terminal
vlan 10
 name MGMT
vlan 20
 name CORP
vlan 30
 name CCTV-POE
exit

interface GigabitEthernet0/1
 description ROUTER_TRUNK_LINK
 switchport mode trunk
 switchport trunk allowed vlan 10,20,30,40
!
interface GigabitEthernet0/12
 description IP_CAMERA_ACCESS
 switchport mode access
 switchport access vlan 30
 spanning-tree portfast
```

> **Best Practice:** Disable web/SSH access to the management interface from user and guest VLANs; only allow management traffic originating from `VLAN 10 (MGMT)`.

## Basic Verification

```bash
show vlan brief
show interfaces trunk
```
