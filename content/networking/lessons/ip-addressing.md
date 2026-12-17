# IP Addressing

:::hook Every device needs an address
A letter needs an address with a region, town, street and house number. A packet needs an **IP address** that says which network the device is on and which device it is. Your phone gets a new one each time it joins a different Wi-Fi network. This lesson explains how those numbers work.
:::

## 1. MAC address vs IP address

| | MAC address | IP address |
|---|---|---|
| Also called | physical / hardware address | logical address |
| OSI layer | 2 (Data Link) | 3 (Network) |
| Size | 48 bits, hex: `00-0C-F1-5E-BE-F2` | IPv4 32 bits: `192.168.6.17` |
| Assigned by | burned in by the **manufacturer** | an **administrator** or **DHCP** |
| Changes? | no (fixed to the NIC) | yes: depends on which network you join |
| Scope | delivery **within the local network** | delivery **across networks** (routing) |
| Structure | flat | **hierarchical**: network part + host part |

Think of the MAC address as your **name** (it stays the same) and the IP address as your **postal address** (it changes when you move). **ARP** links the two on a LAN.

## 2. IPv4 structure

An IPv4 address is **32 bits**, written as **four octets** (8 bits each) in **dotted decimal**. Each octet is 0–255.

`192.168.6.17` = `11000000.10101000.00000110.00010001`

**Binary ↔ decimal:** the 8 bit positions are worth **128, 64, 32, 16, 8, 4, 2, 1**.

:::example Worked example: 192 to binary
192 = 128 + 64 → `11000000`. And 17 = 16 + 1 → `00010001`.
Going back the other way: `10101000` = 128 + 32 + 8 = **168**.
:::

Every address has a **network portion** (which network) and a **host portion** (which device on it). The **subnet mask** shows where the split is: 1s mark network bits and 0s mark host bits.

`192.168.6.17` with mask `255.255.255.0` (/24): network = `192.168.6`, host = `17`.

## 3. Address classes (classful addressing)

| Class | First octet | First bits | Default mask | Networks / hosts | Use |
|---|---|---|---|---|---|
| **A** | **1–126** | 0 | 255.0.0.0 (/8) | 126 networks, ~16.7 million hosts each | very large organisations |
| **B** | **128–191** | 10 | 255.255.0.0 (/16) | 16,384 networks, 65,534 hosts each | medium to large |
| **C** | **192–223** | 110 | 255.255.255.0 (/24) | ~2 million networks, **254** hosts each | small networks |
| **D** | 224–239 | 1110 | n/a | **multicast** (one sender to a group) | streaming, routing protocols |
| **E** | 240–255 | 1111 | n/a | **experimental** / reserved | |

**127.x.x.x** isn't in any class: it's the **loopback** range (`127.0.0.1` = this computer itself).

Hosts per network = **2^(host bits) − 2**. You subtract 2 because the **all-0s host** is the **network address** and the **all-1s host** is the **broadcast address**. For example, class C has 8 host bits, so 2⁸ − 2 = **254**.

## 4. Private, public and special addresses

**Private addresses (RFC 1918)** can be used freely inside any LAN but are **not routed on the Internet**:

| Class | Private range |
|---|---|
| A | **10.0.0.0 – 10.255.255.255** (10.0.0.0/8) |
| B | **172.16.0.0 – 172.31.255.255** (172.16.0.0/12) |
| C | **192.168.0.0 – 192.168.255.255** (192.168.0.0/16) |

**Special addresses:**
- `127.0.0.1`: **loopback** (test your own network stack with `ping 127.0.0.1`).
- `169.254.x.x`: **APIPA**. Windows gives itself this when **no DHCP server answers**. Seeing it means "no network configuration received".
- `0.0.0.0`: "this network" / default route.
- `255.255.255.255`: broadcast to everyone on the local network.

## 5. NAT

There aren't enough IPv4 addresses (about 4.3 billion) for every device. **NAT** (Network Address Translation) lets a whole LAN of private addresses share **one public address**: the router rewrites the source address of outgoing packets and remembers which inside device each reply belongs to (**PAT**, NAT overload, uses port numbers for this). Your home router does this.

## 6. How a PC gets its address

- **Static**: typed in by an administrator. Used for servers, printers and routers, which must keep the same address.
- **Dynamic (DHCP)**: leased automatically by a DHCP server (**DORA**: Discover, Offer, Request, Acknowledge), together with the **subnet mask**, **default gateway** and **DNS server**. Used for ordinary PCs and phones.

**Default gateway:** when the destination is **outside** its own network, a PC sends the packet to the default gateway (the router). It uses its mask to decide whether a destination is local.

## 7. IPv6

IPv6 was created because IPv4 addresses were running out.

| | IPv4 | IPv6 |
|---|---|---|
| Length | 32 bits | **128 bits** |
| Written as | dotted decimal `192.168.1.1` | **hexadecimal**, 8 groups separated by colons: `2001:0db8:0000:0000:0000:ff00:0042:8329` |
| Number of addresses | ~4.3 billion | ~3.4 × 10³⁸ (practically unlimited) |
| Configuration | manual or DHCP | also **auto-configuration** (SLAAC) |
| NAT needed? | usually | not needed |
| Security | IPsec optional | IPsec built into the design |

**Shortening IPv6:** drop leading zeros in each group, and replace **one** run of all-zero groups with `::`. So `2001:0db8:0000:0000:0000:ff00:0042:8329` → `2001:db8::ff00:42:8329`. IPv6 loopback is `::1`.

:::exam Exam corner
- *"Distinguish MAC and IP addresses."* Use the table in section 1.
- *"State the classes of IPv4 addresses with their ranges and default masks."*
- *"Identify the class of 172.20.5.1 / 10.1.1.1 / 200.1.1.1."* B / A / C. *"Is it private?"* 172.20 and 10.x are private. 200.1.1.1 is public.
- *"Convert 192.168.10.5 to binary."*
- *"Why subtract 2 when calculating hosts?"* The network and broadcast addresses can't be given to hosts.
- *"Explain NAT"*, *"state three differences between IPv4 and IPv6"*, *"compress this IPv6 address"*.
:::

:::tip One-minute summary
- MAC: 48-bit, Layer 2, factory-set, local delivery. IP: 32-bit (IPv4), Layer 3, assigned, routing.
- Classes by first octet: A 1–126 (/8), B 128–191 (/16), C 192–223 (/24), D multicast, E experimental. 127 = loopback.
- Private: 10/8, 172.16–31, 192.168/16. 169.254 = APIPA (no DHCP).
- Hosts = 2ⁿ − 2. NAT shares one public address. IPv6 = 128-bit hex.
:::
