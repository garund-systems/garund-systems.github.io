---
layout: post
title: "Checklist de endurecimiento para desplegar servicios autoalojados en Linux"
excerpt: "Pasos esenciales de seguridad, firewall y respaldos antes de publicar aplicaciones web en un servidor VPS."
author: "GARUND SYSTEMS"
date: 2026-11-28
categories: [sistemas, proyectos, infraestructura]
---

Antes de instalar Docker o exponer cualquier servicio en un servidor Linux recién aprovisionado, conviene ejecutar una lista breve pero estricta de endurecimiento (*hardening*).

## 1. Acceso SSH únicamente por llave pública

Crea un usuario administrativo sin usar `root` directamente y deshabilita la autenticación por contraseña en `/etc/ssh/sshd_config`:

```bash
PermitRootLogin no
PasswordAuthentication no
PubkeyAuthentication yes
```

Recarga el servicio tras validar la sintaxis:

```bash
sudo sshd -t && sudo systemctl reload ssh
```

## 2. Firewall con UFW

Bloquea todo el tráfico entrante por defecto y abre únicamente los puertos estrictamente necesarios:

```bash
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow OpenSSH
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
```

## 3. Respaldos automatizados

Un servicio en producción sin respaldos verificados es un riesgo innecesario. Programa respaldos diarios de bases de datos y volúmenes hacia almacenamiento externo y prueba una restauración al menos una vez al mes.
