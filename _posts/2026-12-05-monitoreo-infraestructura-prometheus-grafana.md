---
layout: post
title: "Monitoreo de servidores y red con Prometheus, Node Exporter y Grafana"
excerpt: "Guía práctica para desplegar observabilidad en tiempo real sobre servidores Linux utilizando Docker Compose."
author: "GARUND SYSTEMS"
date: 2026-12-05
categories: [sistemas, infraestructura]
---

Administrar servidores sin métricas es operar a ciegas. Implementar una pila ligera con **Prometheus** y **Grafana** permite detectar saturación de disco, fugas de memoria o caídas de servicio antes de que los usuarios reporten el problema.

## Arquitectura de la pila

1. **Node Exporter:** expone métricas del sistema operativo (CPU, RAM, I/O de disco, interfaces de red) en el puerto `9100`.
2. **Prometheus:** recolecta y almacena las series de tiempo mediante *scraping* periódico.
3. **Grafana:** visualiza los tableros y gestiona alertas por correo o Telegram.

## Archivo `docker-compose.yml`

```yaml
services:
  prometheus:
    image: prom/prometheus:latest
    container_name: garund-prometheus
    restart: unless-stopped
    volumes:
      - ./prometheus.yml:/etc/prometheus/prometheus.yml:ro
      - prometheus_data:/prometheus
    ports:
      - "127.0.0.1:9090:9090"

  node-exporter:
    image: prom/node-exporter:latest
    container_name: garund-node-exporter
    restart: unless-stopped
    pid: host
    volumes:
      - /:/host:ro,rslave
    command:
      - '--path.rootfs=/host'

  grafana:
    image: grafana/grafana-oss:latest
    container_name: garund-grafana
    restart: unless-stopped
    ports:
      - "127.0.0.1:3000:3000"
    volumes:
      - grafana_data:/var/lib/grafana

volumes:
  prometheus_data:
  grafana_data:
```

## Configuración mínima de `prometheus.yml`

```yaml
global:
  scrape_interval: 15s

scrape_configs:
  - job_name: "servidor-principal"
    static_configs:
      - targets: ["node-exporter:9100"]
```

Una vez levantados los contenedores con `docker compose up -d`, importa el dashboard **1860 (Node Exporter Full)** en Grafana para tener visibilidad completa en menos de cinco minutos.
