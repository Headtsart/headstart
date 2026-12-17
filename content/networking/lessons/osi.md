# The OSI Model

:::hook Posting a parcel
To send a parcel abroad you don't build roads or fly planes. You write the address, the post office stamps and sorts it, a truck carries it to the airport, a plane flies it, and the process runs in reverse at the other end. Each step does **one job** and trusts the others to do theirs.

Network communication works the same way. The **OSI model** splits the job into **7 layers**.
:::

## 1. Why a layered model?

The **OSI** (**O**pen **S**ystems **I**nterconnection) **reference model** was published by the **ISO** (International Organization for Standardization) in 1984. It's a **conceptual framework** describing how data moves from an application on one computer to an application on another.

Benefits of layering:
1. **Reduces complexity**: one big problem becomes 7 smaller ones.
2. **Standardises interfaces**, so different vendors' products work together (**interoperability**).
3. **Modular engineering**: change one layer (e.g. switch from copper to fibre) without changing the others.
4. **Accelerates evolution**: each layer can improve on its own.
5. **Simplifies teaching, learning and troubleshooting**.

## 2. The seven layers

Remember them **top to bottom (7 → 1)** with **"All People Seem To Need Data Processing"**, or **bottom to top (1 → 7)** with **"Please Do Not Throw Sausage Pizza Away"**.

| # | Layer | Main job | PDU | Examples | Devices |
|---|---|---|---|---|---|
| 7 | **Application** | network services for user programs | data | HTTP, FTP, SMTP, DNS, DHCP, Telnet | gateway |
| 6 | **Presentation** | **data representation**: translation, **encryption**, **compression** | data | JPEG, MP3, ASCII, SSL/TLS | |
| 5 | **Session** | **inter-host communication**: opens, manages and closes sessions, checkpoints | data | NetBIOS, RPC | |
| 4 | **Transport** | **end-to-end** delivery: segmentation, **reliability** (error recovery), **flow control**, port numbers | **segment** | **TCP, UDP** | |
| 3 | **Network** | **logical (IP) addressing**, **routing**: best path selection, QoS | **packet** | **IP**, ICMP, OSPF | **router**, Layer 3 switch |
| 2 | **Data Link** | **access to the media**: framing, **MAC (physical) addressing**, error detection (FCS) | **frame** | Ethernet, Wi-Fi 802.11, PPP | **switch**, bridge, NIC |
| 1 | **Physical** | **binary transmission**: electrical, mechanical and functional specs for sending bits | **bits** | cables, connectors, voltages, RJ-45 | **hub**, repeater, cables |

<figure class="figure figure-diagram"><img src="images/networking/osi-tcpip.svg" alt="The seven OSI layers in coloured bands, beside the four TCP/IP layers, with the PDU, examples and devices for each layer" loading="lazy"><figcaption><strong>The OSI model beside TCP/IP</strong>, with the data unit (PDU), example protocols and devices at each layer.</figcaption></figure>

**Upper layers (7–5)** deal with the application and data. **Lower layers (4–1)** deal with moving the data. Layer 4 is the bridge between them.

**The Data Link layer** has two **sublayers**: **LLC** (Logical Link Control), which talks to the Network layer, and **MAC** (Media Access Control), which handles addressing and access to the medium.

## 3. Encapsulation

As data goes **down** the sender's layers, each layer **adds its own header** (and the Data Link layer also adds a trailer). This is **encapsulation**. At the receiver, each layer reads and **removes** its header on the way **up**: **de-encapsulation**.

Step through a real web request below. Click Next, or click any layer:

:::playground osi
:::

**Data → Segment → Packet → Frame → Bits.** Learn this order: it's in nearly every exam.

**Peer communication:** each layer "talks" to the **same layer** on the other computer through its header. The receiver's Transport layer reads the header written by the sender's Transport layer.

## 4. Troubleshooting with layers

Network technicians work **bottom-up**:
1. Physical: is the cable plugged in, and is the link light on?
2. Data Link: is the switch port up, and is the MAC address seen?
3. Network: does the PC have an IP address, and can you `ping` the gateway?
4. Higher layers: is DNS working, and is the website up?

:::example Worked example: which layer?
| Problem or item | Layer |
|---|---|
| A broken RJ-45 connector | 1 Physical |
| A switch forwards a frame using a MAC address | 2 Data Link |
| A router chooses a path to 172.16.50.0 | 3 Network |
| A lost segment is re-sent by TCP | 4 Transport |
| Data is encrypted before sending | 6 Presentation |
| A browser requests a page with HTTP | 7 Application |
:::

:::exam Exam corner
- *"List the seven layers of the OSI model and explain the function of each."* (10–14 marks). Use the table, and give an example protocol and device per layer.
- *"State four reasons for using a layered model."*
- *"What is encapsulation?"* Each layer adds a header (and the Data Link layer a trailer) to the data from the layer above. Name the PDUs.
- *"At which layer does a switch / router / hub operate?"* 2 / 3 / 1.
- *"Distinguish the MAC and LLC sublayers."*
:::

:::tip One-minute summary
- 7 Application, 6 Presentation, 5 Session, 4 Transport, 3 Network, 2 Data Link, 1 Physical.
- PDUs: data → **segment** (L4) → **packet** (L3) → **frame** (L2) → **bits** (L1).
- Hub L1, switch L2 (MAC), router L3 (IP). TCP/UDP at L4. Encryption at L6.
- Encapsulation adds headers going down. De-encapsulation removes them going up.
:::
