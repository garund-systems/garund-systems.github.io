---
layout: post
lang: en
ref: prometheus-grafana-monitoring
tipo: proyecto
estado: "In Production"
title: "Server and Network Monitoring with Prometheus, Node Exporter, and Grafana"
excerpt: "Real-world implementation of real-time observability on Linux servers using Docker Compose and automated alerts."
author: "GARUND SYSTEMS"
date: 2026-12-05
categories: [systems, infrastructure]
---

Managing servers without metrics means operating blind. Deploying a lightweight stack with **Prometheus** and **Grafana** makes it possible to detect disk saturation, memory leaks, or service outages before users ever report a problem.

## Stack Architecture

1. **Node Exporter:** exposes operating system metrics (CPU, RAM, disk I/O, network interfaces) on port `9100`.
2. **Prometheus:** collects and stores time-series data through periodic scraping.
3. **Grafana:** visualizes dashboards and manages alerts via email or Telegram.

## `docker-compose.yml` File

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

Once the containers are running with `docker compose up -d`, import dashboard **1860 (Node Exporter Full)** in Grafana to get complete visibility in under five minutes.
