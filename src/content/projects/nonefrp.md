---
title: NoneFrp
summary: 让家里 Windows 上的 Minecraft 服务器被外部直连。中继单端口多房间，能直连就不走中继。
summaryEn: Lets a Minecraft server at home accept direct outside connections. One relay port serves many rooms, and direct routes win when available.
lang: Go
category: 网络服务
repo: https://github.com/Sunse666/NoneFrp
order: 7
updated: 2026-10-24
cover: /covers/nonefrp.webp
---

## 解决什么问题

家里跑的 MC 服务器没有公网 IP，朋友连不进来。常规做法是用 frp 之类的内网穿透，
但要自己配端口、配隧道，房主还得懂这些东西。NoneFrp 把这一整套包成一个向导。

## 结构

```
玩家 ──TCP──▶ 中继服务器（Linux, 公网 IP）  ◀──WSS 出站── 房主
                    │
                    └─ 按 MC 握手里的域名分流 ───▶ 127.0.0.1:25565
```

房主端是出站连接，**不需要在路由器上开任何端口**。

## 几个设计

- **单端口多房间**：中继只监听 25565，按 MC 握手包里的域名把玩家分到不同房间，不用一人一个端口
- **邀请码**：一次性或永久码，房主在网页里粘进去点保存就完成配置
- **直连分流**：界面会列出局域网、公网 IPv6、Tailscale 这类地址，能直连就不走中继，延迟更低也不耗中继流量
- **可诊断**：网页显示连接状态、在线人数、流量，以及**本地服务器是否真的在监听**——这一步能排掉大半「连不上」的报障

不支持基岩版（UDP 19132）、语音模组的 UDP 和 1.6 及更早的客户端。
