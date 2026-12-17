# Network Topologies

:::hook Why one broken cable can stop a whole office
In some offices, unplugging one cable takes everyone offline. In others you could cut half the cables and work would carry on. The difference is the **topology**: the shape in which the devices are connected.
:::

## 1. Physical vs logical topology

- **Physical topology**: how the devices and cables are actually **laid out**.
- **Logical topology**: how data actually **flows**. Old Ethernet hubs were physically a star but logically a bus, because every signal went to everyone.

## 2. The main topologies

Try each one below. Click a cable to cut it, or a device to switch it off, and see how many computers can still talk.

<figure class="figure figure-diagram"><img src="images/networking/topologies.png" alt="Diagrams of ring, mesh, star, fully connected, line, tree and bus network topologies" loading="lazy"><figcaption><strong>The standard topology diagrams</strong> you'll be asked to draw: ring, mesh, star, fully connected (full mesh), line, tree and bus. <span class="credit">Photo: Maksim / Malyszkz, public domain</span></figcaption></figure>

:::playground topology
:::

### Bus

All devices attach to **one main cable (the backbone or segment)**, with a **terminator** at each end to absorb signals so they don't bounce back. Data sent by one device travels the whole cable, and every device sees it.

| Advantages | Disadvantages |
|---|---|
| cheap: uses the least cable | **one break in the backbone brings down the whole network** |
| easy to set up for a few devices | hard to find faults |
| | performance drops as devices are added (**collisions**) |
| | only one device can send at a time |

### Star

Every device has its **own cable to a central device** (today a **switch**, formerly a hub). This is the topology of almost every modern LAN.

| Advantages | Disadvantages |
|---|---|
| one cable failing affects **only that device** | **the central device is a single point of failure** |
| easy to add or remove devices | uses more cable than bus |
| easy to find faults | the switch costs money |
| good performance with a switch | |

**Extended star**: several stars linked to a central switch, e.g. a switch on each floor connected to a main switch. It's the usual design for large LANs.

### Ring

Each device connects to **exactly two neighbours**, forming a circle. Data travels in one direction, passed from device to device. In **Token Ring**, a special message called the **token** circulates, and only the device holding it may send, so there are no collisions.

| Advantages | Disadvantages |
|---|---|
| no collisions (token passing) | **one failed device or cable breaks the ring** |
| equal access for every device | adding a device disrupts the network |
| performs well under heavy load | slow when there are many devices |

A **dual ring** (as in FDDI) adds a second ring in the opposite direction for backup.

### Mesh

Devices are connected with **many redundant links**. In a **full mesh** every device connects to every other one, and a **partial mesh** connects only some.

Number of links in a full mesh of **n** devices: **n(n − 1) ÷ 2**. For example, 5 devices need 5 × 4 ÷ 2 = **10** links, and 10 devices need **45**.

| Advantages | Disadvantages |
|---|---|
| **very reliable**: if one link fails, data takes another path | **expensive**: lots of cables and ports |
| no traffic problems, because there are dedicated links | difficult to install and manage |
| private and secure point-to-point links | |

The **Internet's core** and the links between major routers are partial mesh.

### Tree (hierarchical)

A hierarchy of stars connected to a root, like a family tree. It's easy to expand, but if the root or a backbone link fails, everything below it is cut off.

### Hybrid

A mix of two or more topologies, e.g. star LANs joined by a ring or mesh backbone. Most real networks are hybrids.

## 3. Choosing a topology

| Factor | Best choice |
|---|---|
| lowest cost, tiny temporary network | bus |
| ordinary office or school LAN | star / extended star |
| reliability is critical (banks, the Internet backbone) | mesh |
| large organisation | hybrid / tree |

:::exam Exam corner
- *"With the aid of diagrams, explain bus, star, ring and mesh topologies, giving two advantages and two disadvantages of each."* Draw neat labelled diagrams: terminators on the bus, a switch in the middle of the star.
- *"How many links are needed for a full mesh of 8 computers?"* 8 × 7 ÷ 2 = **28**.
- *"Why is the star the most popular LAN topology?"* Fault isolation, easy expansion, easy troubleshooting.
- *"Distinguish physical and logical topology."*
:::

:::tip One-minute summary
- **Bus**: one backbone with terminators. Cheap, but one break stops everything.
- **Star**: a central switch. A cable fault isolates one PC, but the centre is a single point of failure.
- **Ring**: neighbour to neighbour, token passing. One break stops it (unless it's a dual ring).
- **Mesh**: redundant links, n(n−1)/2. Reliable but costly.
- Tree = hierarchy of stars. Hybrid = a mix.
:::
