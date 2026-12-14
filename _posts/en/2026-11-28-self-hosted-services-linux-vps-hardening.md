---
layout: post
lang: en
ref: linux-vps-hardening
tipo: blog
title: "Hardening Checklist for Deploying Self-Hosted Services on Linux"
excerpt: "Essential security, firewall, and backup steps before publishing web applications on a VPS server."
author: "GARUND SYSTEMS"
date: 2026-11-28
categories: [systems, infrastructure]
---

Before installing Docker or exposing any service on a newly provisioned Linux server, it is best practice to run through a brief yet strict hardening checklist.

## 1. SSH Access via Public Key Only

Create an administrative user instead of using `root` directly, and disable password authentication in `/etc/ssh/sshd_config`:

```bash
PermitRootLogin no
PasswordAuthentication no
PubkeyAuthentication yes
```

Reload the service after validating the configuration syntax:

```bash
sudo sshd -t && sudo systemctl reload ssh
```

## 2. Firewall with UFW

```bash
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow OpenSSH
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
```

## 3. Automated Backups

A production service without verified backups is an unnecessary risk. Schedule daily backups of databases and volumes to external storage, and test a full restoration at least once a month.
