---
layout: post
title: "Diseño de una red segmentada con VLANs para entornos multi-equipo"
excerpt: "Cómo separar tráfico administrativo, cámaras PoE y equipos críticos para mejorar la seguridad y el rendimiento de tu red local."
author: "GARUND SYSTEMS"
date: 2026-12-10
categories: [telecomunicaciones, proyectos]
---

Cuando una red local crece sin segmentación, cualquier falla de broadcast, bucle o dispositivo comprometido afecta a toda la operación. En **GARUND SYSTEMS** aplicamos segmentación por **VLANs (IEEE 802.1Q)** como estándar base en cada proyecto de infraestructura.

## Plan de direccionamiento recomendado

Una distribución clara facilita el diagnóstico y la aplicación de reglas de firewall:

| VLAN ID | Nombre | Subred | Uso principal |
| :--- | :--- | :--- | :--- |
| `10` | MGMT | `10.10.10.0/24` | Administración de switches, APs y servidores |
| `20` | CORP | `10.10.20.0/24` | Estaciones de trabajo y usuarios internos |
| `30` | CCTV-POE | `10.10.30.0/24` | Cámaras IP PoE y grabadores NVR (sin salida a internet) |
| `40` | GUEST | `10.10.40.0/24` | Red Wi-Fi aislada para visitantes |

## Ejemplo de configuración en switch administrable (CLI)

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
 description ENLACE_TRUNK_ROUTER
 switchport mode trunk
 switchport trunk allowed vlan 10,20,30,40
!
interface GigabitEthernet0/12
 description CAMARA_IP_ACCESO
 switchport mode access
 switchport access vlan 30
 spanning-tree portfast
```

> **Buena práctica:** Desactiva el acceso web/SSH a la interfaz de administración desde las VLANs de usuarios y visitantes; permite únicamente tráfico proveniente de `VLAN 10 (MGMT)`.

## Verificación básica

Una vez aplicada la configuración, valida la tabla de VLANs y el enlace troncal antes de conectar el resto de los nodos:

```bash
show vlan brief
show interfaces trunk
```

Con esta estructura, el aislamiento de fallas es inmediato y escalar a nuevas sucursales o enlaces VPN resulta mucho más ordenado.
