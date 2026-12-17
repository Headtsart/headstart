# Transmission Media & WAN Technologies

:::hook Copper, glass and air
Data can travel as **electricity in copper**, as **light in glass** or as **radio waves through the air**. The undersea cables landing at Accra carry Ghana's Internet as pulses of light. Your Wi-Fi carries it the last few metres as radio. Choosing the right medium means trading off speed, distance, cost and interference.
:::

## 1. Guided vs unguided media

- **Guided (wired)**: the signal follows a physical path: **twisted pair, coaxial, fibre optic**.
- **Unguided (wireless)**: signals spread through the air or space: **radio (Wi-Fi, Bluetooth), microwave, infrared, satellite**.

## 2. Twisted pair

Pairs of insulated copper wires **twisted together** (4 pairs in an Ethernet cable). The twisting cancels out electromagnetic interference (EMI) and **crosstalk** between pairs. It's the most common LAN cable, using **RJ-45** connectors.

| Type | Meaning |
|---|---|
| **UTP** (Unshielded Twisted Pair) | no metal shield: cheap, flexible, the usual choice |
| **STP** (Shielded Twisted Pair) | foil or braid shield: better against interference (factories, near motors), more expensive and stiffer |

<div class="figure-row"><figure class="figure"><img src="images/networking/utp-cable.jpg" alt="A grey UTP cable with its jacket stripped back showing four twisted pairs of coloured wires" loading="lazy"><figcaption><strong>UTP cable</strong>: four twisted pairs (orange, green, blue, brown) inside a plastic jacket. <span class="credit">Photo: Baran Ivo, public domain</span></figcaption></figure><figure class="figure"><img src="images/networking/rj45-connector.jpg" alt="A grey Ethernet patch cable ending in a clear RJ-45 plug with eight gold pins" loading="lazy"><figcaption><strong>RJ-45 connector</strong> on an Ethernet cable: 8 pins, one per wire. <span class="credit">Photo: David Monniaux, CC BY-SA 3.0</span></figcaption></figure></div>

**Categories:** Cat 5e (1 Gbps), **Cat 6** (1 Gbps, 10 Gbps up to 55 m), Cat 6a (10 Gbps up to 100 m). The maximum length of an Ethernet run is **100 metres**.

**Wiring standards:** **T568A** and **T568B** set the colour order of the 8 wires.
- **Straight-through cable**: same standard at both ends. Connects **different** devices: PC ↔ switch, switch ↔ router.
- **Crossover cable**: T568A at one end and T568B at the other. Connects **similar** devices: PC ↔ PC, switch ↔ switch. (Modern ports with **Auto-MDIX** sort this out automatically.)

<figure class="figure figure-diagram"><img src="images/networking/t568-wiring.svg" alt="Pin-by-pin colour order of T568A and T568B: T568B starts white-orange, orange, white-green, blue, white-blue, green, white-brown, brown" loading="lazy"><figcaption><strong>T568A vs T568B.</strong> The only difference: the orange and green pairs swap places.</figcaption></figure>

## 3. Coaxial cable

A central copper conductor, plastic insulation, a **braided copper shield** and an outer jacket. It resists interference well. It was used in old **bus** Ethernet (10Base2 with **BNC** connectors) and is still used for **cable TV** and cable Internet (F connector).

<div class="figure-row"><figure class="figure"><img src="images/networking/coaxial-cutaway.png" alt="Cutaway of a coaxial cable showing the copper centre core, white dielectric insulator, metallic shield and plastic jacket" loading="lazy"><figcaption><strong>Inside a coaxial cable</strong>: centre core, insulator, braided metal shield, outer jacket. <span class="credit">Photo: Tkgd2007, CC BY 3.0</span></figcaption></figure><figure class="figure"><img src="images/networking/bnc-connector.jpg" alt="A silver BNC bayonet connector on the end of a black coaxial cable" loading="lazy"><figcaption><strong>BNC connector</strong>: twist-and-lock, used on old coax Ethernet and CCTV. <span class="credit">Photo: Jonas Bergsten, public domain</span></figcaption></figure></div>

## 4. Fibre optic

Data travels as **pulses of light** through a thin strand of **glass** (core and cladding), protected by Kevlar and a jacket. Connectors include **SC, LC and ST**.

| Type | Light source | Distance | Use |
|---|---|---|---|
| **Single-mode (SMF)** | laser, one narrow path | very long: tens of km and more | WANs, undersea cables, ISP backbones |
| **Multimode (MMF)** | LED, many paths | shorter: up to about 2 km | campus backbones, data centres |

<div class="figure-row"><figure class="figure"><img src="images/networking/fibre-strands.jpg" alt="Dozens of thin optical fibres glowing red at their tips in the dark" loading="lazy"><figcaption><strong>Optical fibres</strong> carrying light: each strand is thinner than a hair. <span class="credit">Photo: Tyler Nienhouse, CC BY 2.0</span></figcaption></figure><figure class="figure"><img src="images/networking/fibre-lc-connector.jpg" alt="A pair of small cream-coloured LC fibre connectors on orange multimode cable" loading="lazy"><figcaption><strong>LC connectors</strong> (small, duplex) on orange multimode fibre. <span class="credit">Photo: Adamantios, CC BY-SA 3.0</span></figcaption></figure><figure class="figure"><img src="images/networking/fibre-sc-connector.jpg" alt="Two square cream-coloured SC fibre connectors on orange fibre cable" loading="lazy"><figcaption><strong>SC connectors</strong>: square push-pull plugs. <span class="credit">Photo: Adamantios, CC BY-SA 3.0</span></figcaption></figure></div>

**Advantages:** huge bandwidth (10 Gbps and much more), very long distances, **immune to electromagnetic interference and lightning**, very hard to tap (secure), light and thin.
**Disadvantages:** **most expensive**, fragile, and needs special skills and tools to join (splice).

## 5. Wireless

| Technology | Range | Use |
|---|---|---|
| **Wi-Fi** (IEEE 802.11 a/b/g/n/ac/ax) | about 30–100 m | WLANs. An **access point** connects wireless devices to the wired LAN |
| **Bluetooth** | about 10 m | PANs: earbuds, keyboards |
| **Infrared** | a few metres, line of sight | TV remotes |
| **Microwave** | tens of km, line of sight | links between towers (the dishes on telecom masts) |
| **Satellite** | worldwide | remote areas, TV. High latency |
| **Cellular** (4G/5G) | km per mast | mobile data |

**Pros:** mobility, no cabling, quick to set up. **Cons:** slower and less reliable than cable, interference (walls, microwaves), and **security** risks, so use **WPA2/WPA3** encryption.

## 6. Comparison

| | Twisted pair | Coaxial | Fibre optic | Wireless LAN |
|---|---|---|---|---|
| Bandwidth | up to 1 Gbps (10 Gbps Cat 6a) | 10–100 Mbps | 10 Gbps or higher | up to 54 Mbps (old 802.11g), over 1 Gbps (Wi-Fi 6) |
| Distance | up to 100 m | up to 500 m | up to 60 km+ | up to 100 m |
| Cost | least expensive | inexpensive | **most expensive** | moderate |
| Interference | some (less with STP) | good resistance | **immune** | high |

## 7. Transmission modes

| Mode | Direction | Example |
|---|---|---|
| **Simplex** | **one way only** | radio and TV broadcast, keyboard → computer |
| **Half duplex** | both ways, but **one at a time** | walkie-talkie, hub-based Ethernet |
| **Full duplex** | both ways **at the same time** | telephone call, switched Ethernet |

**Serial vs parallel:** serial sends one bit at a time over one line (USB, network cables). Parallel sends several bits at once over several lines (short distances only).

## 8. WAN technologies

Organisations rarely own long-distance cables, so they **lease** WAN connections from service providers.

| Technology | How it works |
|---|---|
| **Leased line** | a **dedicated**, permanent point-to-point link (synchronous serial). Always on, guaranteed speed, expensive |
| **Circuit-switched** (dial-up, **ISDN**) | a path is set up for the call and released afterwards, like a phone call. Pay per use, slow |
| **Packet-switched** (**Frame Relay**, X.25, MPLS) | data is split into packets that **share** the provider's network. Cheaper than a leased line |
| **DSL** | broadband over **telephone lines** (RJ-11). ADSL has faster download than upload |
| **Cable modem** | broadband over the **cable TV** coaxial network |
| **Fibre to the home (FTTH)** | fibre right to the building: the fastest |
| **Cellular / wireless WAN** | 4G/5G mobile broadband |
| **Satellite** | anywhere, but with high latency |

A **modem** (**mo**dulator–**dem**odulator) converts digital data into signals for the line and back again. A **CSU/DSU** connects a router to a digital leased line.

:::exam Exam corner
- *"Distinguish guided and unguided media"*, with two examples each.
- *"Compare twisted pair, coaxial and fibre optic cable"*: bandwidth, distance, cost, interference. Learn the comparison table.
- *"State four advantages of fibre optic cable."*
- *"Distinguish UTP and STP"*, and *"straight-through vs crossover cables"*, with what each connects.
- *"Explain simplex, half duplex and full duplex"*, with examples.
- *"Describe three WAN technologies."* Leased line, circuit-switched, packet-switched.
:::

:::tip One-minute summary
- Guided: twisted pair (RJ-45, 100 m), coax (BNC), fibre (light, immune to EMI, longest, dearest). Unguided: Wi-Fi, Bluetooth, microwave, satellite.
- Straight-through = different devices. Crossover = same devices.
- Simplex (one way), half duplex (turns), full duplex (both at once).
- WAN: leased line (dedicated), circuit-switched (ISDN), packet-switched (Frame Relay), DSL, cable, fibre, cellular.
:::
