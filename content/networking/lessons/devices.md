# Network Devices

:::hook The boxes with blinking lights
Look into any server room or office cupboard and you'll see boxes full of cables and blinking lights. Each one does a different job: some just repeat signals, some read MAC addresses, some read IP addresses and choose routes across the world. Knowing **which device works at which OSI layer** is one of the most examined topics in networking.
:::

## 1. Network Interface Card (NIC)

The **NIC** (network adapter) connects a computer to the network, either wired (RJ-45 port) or wireless (an antenna). Every NIC has a unique, factory-assigned **MAC address** (**hardware/physical address**): 48 bits, written in hex like `00-0C-F1-5E-BE-F2`. The first half identifies the manufacturer. It works at **Layers 1 and 2**.

<figure class="figure figure-small"><img src="images/networking/nic.jpg" alt="A green PCI network interface card with an RJ-45 port on its metal bracket" loading="lazy"><figcaption><strong>A network interface card (NIC)</strong> that plugs into a PCI slot. Laptops and phones have the NIC built into the motherboard. <span class="credit">Photo: Sub, public domain</span></figcaption></figure>

## 2. Repeater and hub (Layer 1)

- A **repeater** **regenerates** (cleans and boosts) a weakened signal so it can travel further than the cable's limit.
- A **hub** (concentrator) is a **multiport repeater**: **whatever arrives on one port is repeated out of all the other ports**. It **doesn't read addresses**.

<figure class="figure figure-small"><img src="images/networking/hub.jpg" alt="A small blue Netgear four-port Ethernet hub with link lights" loading="lazy"><figcaption><strong>A 4-port Ethernet hub.</strong> Notice the shared Col (collision) light: every port is in one collision domain. <span class="credit">Photo: Plugwash, public domain</span></figcaption></figure>

Problems with hubs: all devices share the bandwidth, every device receives every frame (poor security), and they form **one collision domain**, so only one device can send at a time (**half duplex**) and collisions slow everything down. Hubs are now obsolete, replaced by switches.

## 3. Bridge and switch (Layer 2)

- A **bridge** connects two LAN segments and filters traffic between them using **MAC addresses**.
- A **switch** is a **multiport bridge**. When a frame arrives, the switch reads the **destination MAC address** and forwards it **only out of the correct port**. This opens a dedicated path between the two ports, which can use the full bandwidth.

<figure class="figure"><img src="images/networking/network-switches.jpg" alt="Rack-mounted network switches with rows of RJ-45 ports full of blue and grey patch cables" loading="lazy"><figcaption><strong>Network switches</strong> in a rack, each port connected to a PC, printer or another switch. <span class="credit">Photo: ShakataGaNai, CC BY-SA 3.0</span></figcaption></figure>

**How a switch learns:** it reads the **source** MAC address of every frame and records which port it came from in its **MAC address table** (also called the CAM table). If the destination isn't in the table yet, or it's a **broadcast** (`FF-FF-FF-FF-FF-FF`), it **floods** the frame out of all ports except the one it arrived on.

Send some frames and compare the two devices:

:::playground switching
:::

Try this: on the **Switch**, send A → C (C isn't known yet, so the frame is flooded), then C → A (A is now known, so only A receives it), then A → C again (now only C receives it).

**Switch vs hub:**

| | Hub | Switch |
|---|---|---|
| OSI layer | 1 | 2 |
| Reads addresses? | no | yes: MAC addresses |
| Sends frames to | **all** ports | **only** the destination port (once learned) |
| Bandwidth | shared by all | full bandwidth **per port** |
| Collision domains | 1 for the whole hub | **1 per port** |
| Duplex | half | full |
| Security | poor: everyone sees everything | better |

**Collision domain vs broadcast domain:**
- **Collision domain**: devices whose signals can collide. A hub = one collision domain. **Each switch port is its own collision domain.**
- **Broadcast domain**: devices that receive each other's broadcasts. **A switch forwards broadcasts** (one broadcast domain). **Routers stop broadcasts**: each router interface is its own broadcast domain.
- **VLANs** (virtual LANs) split one switch into several separate broadcast domains, e.g. staff and students on the same switch but in separate networks.

## 4. Router (Layer 3)

A **router** connects **different networks** (e.g. your LAN to the Internet) and forwards **packets** between them using **IP addresses**. It keeps a **routing table** of known networks and chooses the **best path** to each destination, either **static** (entered by an administrator) or **dynamic**, learned from routing protocols such as **RIP, OSPF, EIGRP** and **BGP** (the Internet's routing protocol).

<figure class="figure"><img src="images/networking/cisco-router.jpg" alt="A Cisco 1900 series router mounted in a black equipment rack" loading="lazy"><figcaption><strong>A Cisco 1900 series router</strong> in an equipment rack: the kind of router you'll configure in Cisco labs. <span class="credit">Photo: Maraguache, CC BY-SA 4.0</span></figcaption></figure>

- Each router interface is a separate network and broadcast domain.
- Your home "Wi-Fi router" actually combines a router, a switch, a wireless access point, a DHCP server, NAT and a firewall in one box.
- Your PC's **default gateway** is the IP address of the router it sends traffic to when the destination is on another network.

## 5. Layer 3 switch and multilayer switching

A **Layer 3 switch** does everything a Layer 2 switch does (many ports, VLANs, fast hardware forwarding) **and also routes** between VLANs using IP addresses. Multilayer switches combine Layer 2, 3 and 4 switching. Compared with routers they have **high speed and low latency**, so they're used in large campus LANs. Routers are still used for WAN connections.

## 6. Gateway

A **gateway** is a combination of hardware and software that connects **dissimilar networks** (different protocols or architectures), performing **translations at multiple OSI layers**, up to the Application layer. Examples: a VoIP gateway linking the phone network to the IP network, an email gateway.

(In everyday use, "default gateway" just means the local router.)

## 7. Firewall

A **firewall** is a system (hardware, software or both) that **manages and controls access between two or more networks**. It allows or blocks traffic according to **rules** based on IP addresses, ports and protocols.

- It sits between the **inside network** (trusted) and the **outside network** (the Internet, untrusted).
- A **DMZ** (demilitarised zone) is a separate network for public servers (web, email), so outsiders can reach them without getting into the inside network.
- Types: **packet-filtering**, **stateful inspection** (remembers connections), **application/proxy**, next-generation. Windows has a built-in host firewall.

## 8. Other devices

| Device | Job |
|---|---|
| **Modem** | converts between digital data and analogue line signals (DSL, cable, dial-up) |
| **Wireless access point (WAP)** | connects Wi-Fi devices to the wired LAN |
| **Wireless router** | router + switch + access point in one |
| **Server** | provides services (files, web, email, DHCP, DNS) to clients |
| **Patch panel** | where building cables terminate in a rack, for neat connections |

<div class="figure-row"><figure class="figure"><img src="images/networking/access-point.jpg" alt="A round white wireless access point mounted on an office ceiling" loading="lazy"><figcaption><strong>A ceiling-mounted wireless access point</strong>, connected to the switch by an Ethernet cable. <span class="credit">Photo: Sabbo91, CC BY-SA 4.0</span></figcaption></figure><figure class="figure"><img src="images/networking/home-router.jpg" alt="A silver ADSL modem router with one antenna and status lights" loading="lazy"><figcaption><strong>A home ADSL router</strong>: modem, router, switch, access point and firewall in one box. <span class="credit">Photo: Asim18, CC BY-SA 3.0</span></figcaption></figure></div>

## 9. Summary: device ↔ layer

| Layer | Devices | Address used |
|---|---|---|
| 1 Physical | cable, repeater, **hub**, modem (mostly) | none |
| 2 Data Link | **switch**, bridge, NIC, access point | **MAC** |
| 3 Network | **router**, Layer 3 switch | **IP** |
| 3–7 | firewall (by type), **gateway** | IP, ports, application data |

:::exam Exam corner
- *"Describe the function and operation of a hub, a switch and a router."*
- *"Distinguish a hub and a switch"* (table above) and *"a switch and a router"* (Layer 2 MAC, within a LAN vs Layer 3 IP, between networks).
- *"Explain how a switch builds its MAC address table."*
- *"What is a firewall? What is a DMZ?"* *"What is a gateway?"*
- *"Distinguish collision domain and broadcast domain."*
:::

:::tip One-minute summary
- Hub = multiport repeater (L1): repeats to all, shared bandwidth, one collision domain.
- Switch = multiport bridge (L2): forwards by MAC, learns from source addresses, floods unknowns and broadcasts.
- Router (L3): connects networks, forwards by IP, routing table, stops broadcasts.
- Layer 3 switch: switching + routing between VLANs. Gateway: joins dissimilar networks. Firewall: controls access with rules (inside, outside, DMZ).
:::
