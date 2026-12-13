---
title: NoneFrp
summary: Lets a Minecraft server at home accept direct outside connections. One relay port serves many rooms, and direct routes win when available.
lang: Go
category: Network Service
repo: https://github.com/Sunse666/NoneFrp
order: 7
updated: 2026-10-24
---

## The problem

A Minecraft server running at home has no public IP, so friends cannot connect. The usual answer is
a tunnel such as frp, but that means configuring ports and tunnels, and the host still has to
understand all of it. NoneFrp wraps the whole thing into a wizard.

## Structure

```
player ──TCP──▶ relay (Linux, public IP)  ◀──WSS outbound── host
                    │
                    └─ routes by the domain in the MC handshake ───▶ 127.0.0.1:25565
```

The host side dials out, so **no port has to be opened on the router**.

## Design decisions

- **One port, many rooms**: the relay listens on 25565 only and splits players by the domain in the
  Minecraft handshake, instead of allocating a port per person
- **Invite codes**: one-time or permanent codes that the host pastes into the web page and saves
- **Direct routing**: the UI lists LAN, public IPv6 and Tailscale style addresses, and prefers a direct
  connection when one exists, which lowers latency and saves relay traffic
- **Diagnosable**: the page reports connection state, player count, traffic and **whether the local
  server is actually listening**, which rules out most "it will not connect" reports

Bedrock edition (UDP 19132), UDP from voice mods, and clients on 1.6 or older are not supported.
