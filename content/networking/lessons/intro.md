# Introduction to Networks

:::hook You're on a network right now
Your phone is connected to a mobile mast, which connects to MTN's or Telecel's network, which connects through undersea cables at the coast to servers in Europe and America. When you send a WhatsApp voice note, it crosses dozens of networks in under a second.

This course is about how those networks are built, and how data finds its way across them.
:::

## 1. What is a network?

:::formal Definition
A **computer network** is **two or more connected computers (or devices) that can share resources**: data, a printer, an Internet connection, applications, or a combination of these.

The devices on a network are called **nodes**. A node that sends or receives data for a user (PC, phone, printer, server) is a **host** or **end device**.
:::

**Why build a network? (Benefits)**
1. **Resource sharing**: one printer, scanner or Internet connection for a whole office.
2. **File and data sharing**: everyone works from the same up-to-date files and databases.
3. **Communication**: email, chat, video calls, VoIP phones.
4. **Centralised management and backup**: software installed, updated and backed up from one place.
5. **Cost savings**: shared hardware and site licences.
6. **Remote access**: work from anywhere.

**Disadvantages:** setup cost, needs skilled administrators, **security risks** (viruses and hackers spread across it), and a server failure can stop everyone working.

## 2. Components of data communication

Every exchange of data has five parts:

| Component | Meaning | Example |
|---|---|---|
| **Message** | the data being sent | a file, a video, a text |
| **Sender** | the device that sends | your phone |
| **Receiver** | the device that receives | a web server |
| **Transmission medium** | the physical path | cable, fibre, radio waves |
| **Protocol** | the agreed **rules** for communicating | HTTP, TCP/IP |

A network itself is built from **end devices** (PCs, phones, servers, printers), **intermediary devices** (switches, routers, access points), **media** (cables, wireless), and **software and protocols**.

:::plain Protocols, in simple words
A protocol is like the rules of a conversation: who speaks first, which language, how to say "I didn't hear that, repeat it". Two devices can only communicate if they follow the same protocol.
:::

## 3. Types of network by size

| Type | Covers | Example | Typical technology |
|---|---|---|---|
| **PAN**: Personal Area Network | a few metres around one person | phone + earbuds + smartwatch | Bluetooth, USB |
| **LAN**: Local Area Network | one building or campus | a school computer lab, an office, home Wi-Fi | Ethernet, Wi-Fi |
| **MAN**: Metropolitan Area Network | a city | linking a bank's branches across Accra; city CCTV | fibre, microwave |
| **WAN**: Wide Area Network | countries and continents | the **Internet** (the largest WAN), a company's offices in Accra, Kumasi and Lagos | leased lines, fibre, satellite |

<figure class="figure figure-diagram"><img src="images/networking/lan-man-wan.svg" alt="Three panels: a LAN inside one building, a MAN linking three sites across a city, and a WAN linking Accra, Lagos and London" loading="lazy"><figcaption><strong>LAN, MAN and WAN</strong> are named by how much ground they cover.</figcaption></figure>

**LAN vs WAN:** a LAN is small, fast (100 Mbps to 10 Gbps), cheap per device, privately owned, with few errors. A WAN covers large distances, is usually slower per user, uses links **leased from service providers** (telecoms), and is more expensive.

Others you may meet: **WLAN** (wireless LAN), **CAN** (campus area network), **SAN** (storage area network).

## 4. Peer-to-peer vs client-server

| | Peer-to-peer (P2P) | Client-server |
|---|---|---|
| Structure | every computer is equal: each shares and uses resources | dedicated **servers** provide services, and **clients** request them |
| Size | small (about 10 or fewer computers) | any size, up to very large |
| Management | each user manages their own machine | **centralised**: one administrator |
| Security | weak | strong, with central logins and permissions |
| Cost | cheap, no server needed | server hardware and software are expensive |
| Failure | one PC failing affects only its shared files | if the server fails, its service stops for everyone |
| Example | a few home PCs sharing a printer; BitTorrent | a university portal, email server, web server |

## 5. Internet, intranet, extranet

- **Internet**: the global, public network of networks.
- **Intranet**: a **private** network inside an organisation, using Internet technologies (web pages, email) but only for staff, e.g. the staff portal.
- **Extranet**: part of an intranet opened to **selected outsiders**, e.g. suppliers checking orders.

## 6. Measuring networks

- **Bandwidth**: the maximum amount of data a link can carry per second, in **bits per second** (bps, Kbps, Mbps, Gbps). Note: **b**its, not **B**ytes. A 100 Mbps link moves about 12.5 MB per second.
- **Throughput**: the speed you actually get (always less than the bandwidth).
- **Latency** (delay): how long data takes to arrive. Satellite links have high latency.

:::example Worked example: download time
How long does a 50 MB file take on a 20 Mbps link (ignoring overheads)?

50 MB = 50 × 8 = **400 megabits**. Time = 400 ÷ 20 = **20 seconds**.
:::

:::real Where you'll see this
- Your home Wi-Fi router creates a LAN. Your ISP connects it to the WAN (the Internet).
- Banks link their branches with MANs and WANs so your account works at any branch.
- "50 Mbps fibre" adverts quote **bandwidth** in bits per second.
:::

:::exam Exam corner
- *"Define a computer network and state four advantages (and two disadvantages)."*
- *"Distinguish LAN, MAN and WAN"*, with an example of each. A table with coverage, speed, ownership and cost earns full marks.
- *"Compare peer-to-peer and client-server networks."*
- *"State the five components of data communication."* Message, sender, receiver, medium, protocol.
- *"What is a protocol?"*
:::

:::tip One-minute summary
- Network = connected devices sharing resources. Nodes, hosts, media, protocols.
- PAN < LAN < MAN < WAN. The Internet is the largest WAN.
- P2P: equal peers, small, cheap. Client-server: central servers, secure, scalable.
- Bandwidth is measured in **bits** per second.
:::
