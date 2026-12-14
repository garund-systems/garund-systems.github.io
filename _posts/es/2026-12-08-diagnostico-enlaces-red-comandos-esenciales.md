---
layout: post
tipo: blog
title: "Diagnóstico de redes en Linux: comandos esenciales para detectar cuellos de botella"
excerpt: "Guía práctica de mtr, ss, dig y tcpdump para aislar fallas de conectividad, DNS y latencia en segundos."
author: "GARUND SYSTEMS"
date: 2026-12-08
categories: [telecomunicaciones, sistemas]
---

Cuando un enlace presenta intermitencia o un servicio deja de responder, contar con un flujo ordenado de diagnóstico evita perder tiempo adivinando la causa raíz.

## 1. Latencia y pérdida de paquetes salto a salto (`mtr`)

A diferencia de `ping` o `traceroute` por separado, `mtr` combina ambos en tiempo real:

```bash
mtr -rwzbc 50 1.1.1.1
```

## 2. Puertos abiertos y sockets activos (`ss`)

Sustituto moderno de `netstat` para verificar qué proceso escucha en cada puerto:

```bash
sudo ss -tulpn
```

## 3. Resolución DNS directa (`dig`)

Verifica si el retraso proviene del servidor DNS configurado o del destino:

```bash
dig +stats @1.1.1.1 github.com A
```

> **Consejo:** Documenta siempre una línea base de latencia de tus enlaces en horario normal para comparar rápidamente cuando ocurra un incidente.
