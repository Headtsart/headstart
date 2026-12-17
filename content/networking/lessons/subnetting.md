# Subnetting

:::hook One big network is a bad idea
A university with one flat network of 5,000 devices would drown in broadcast traffic, and anyone could reach the finance office's PCs from the hostel Wi-Fi. **Subnetting** splits one network into smaller **subnets** (one per department, floor or building) that are faster, more secure and easier to manage.

It's also the most calculation-heavy part of networking exams, so this lesson goes step by step.
:::

## 1. Why subnet?

1. **Less broadcast traffic**: broadcasts stay inside their own subnet.
2. **Better security**: a router or firewall between subnets controls what can cross.
3. **Efficient use of addresses**: give each department only as many as it needs.
4. **Easier management and troubleshooting**: problems are contained in one subnet.

## 2. Masks and CIDR notation

Subnetting **borrows bits from the host part** to make more network bits. The mask grows longer.

**CIDR** (Classless Inter-Domain Routing) notation writes the mask as **/number of network bits**: `192.168.10.0/26` means the first 26 bits are network bits.

| Prefix | Mask | Last octet in binary | Block size | Usable hosts |
|---|---|---|---|---|
| /24 | 255.255.255.0 | 00000000 | 256 | 254 |
| /25 | 255.255.255.**128** | 10000000 | 128 | 126 |
| /26 | 255.255.255.**192** | 11000000 | 64 | 62 |
| /27 | 255.255.255.**224** | 11100000 | 32 | 30 |
| /28 | 255.255.255.**240** | 11110000 | 16 | 14 |
| /29 | 255.255.255.**248** | 11111000 | 8 | 6 |
| /30 | 255.255.255.**252** | 11111100 | 4 | 2 (used for router-to-router links) |

Mask octet values to know: **128, 192, 224, 240, 248, 252, 254, 255**. Each one adds the next bit value: 128 + 64 = 192, + 32 = 224, and so on.

## 3. The two key formulas

:::formal Formulas
- **Number of subnets = 2ˢ**, where **s** = number of **borrowed** bits.
- **Usable hosts per subnet = 2ʰ − 2**, where **h** = number of **host bits remaining** (32 − prefix).
- **Block size** (the gap between subnets) = 256 − the mask value in the "interesting" octet.
:::

## 4. Finding network, broadcast and host range

:::example Worked example: 192.168.10.77/26
1. **Mask:** /26 = 255.255.255.**192**. The interesting octet is the 4th.
2. **Block size:** 256 − 192 = **64**. The subnets start at **0, 64, 128, 192**.
3. **Which block contains 77?** 64 ≤ 77 < 128, so the block starts at **64**.
4. **Network address:** 192.168.10.**64**.
5. **Broadcast address:** next block minus 1 = 128 − 1 → 192.168.10.**127**.
6. **Usable hosts:** .65 to .126. That's 2⁶ − 2 = **62** hosts.
:::

Check it and try your own addresses. The calculator shows the binary and the same "magic number" working:

:::playground subnet
192.168.10.77/26
:::

**The binary method** (to show your understanding in exams): write the IP and mask in binary, then **AND** them. Where the mask has 1s you keep the IP bit, and where it has 0s you write 0. The result is the network address. Setting all the host bits to 1 gives the broadcast address.

## 5. Subnetting a network to meet requirements

:::example Worked example: 4 departments
*You have 192.168.1.0/24. Create 4 equal subnets.*

1. Bits needed: 2ˢ ≥ 4 → **s = 2**. New prefix: 24 + 2 = **/26** (mask 255.255.255.192).
2. Hosts per subnet: 2⁶ − 2 = **62**. Block size: **64**.
3. Subnets:

| Subnet | Network | First host | Last host | Broadcast |
|---|---|---|---|---|
| 1 | 192.168.1.0 | .1 | .62 | .63 |
| 2 | 192.168.1.64 | .65 | .126 | .127 |
| 3 | 192.168.1.128 | .129 | .190 | .191 |
| 4 | 192.168.1.192 | .193 | .254 | .255 |
:::

:::example Worked example: by host count
*Each subnet needs at least 25 hosts. Which mask?*

You need 2ʰ − 2 ≥ 25. With h = 5: 32 − 2 = **30** ✓ (h = 4 gives only 14 ✗). So 5 host bits → prefix 32 − 5 = **/27**, mask **255.255.255.224**. From a /24 you borrowed 3 bits → 2³ = **8 subnets** of 30 hosts each.
:::

## 6. Class B example

:::example 172.16.40.200/20
- /20: the interesting octet is the **3rd**, and the mask is 255.255.**240**.0. Block size = 256 − 240 = **16**.
- In the 3rd octet, 40 is in the block 32–47 → network **172.16.32.0**, broadcast **172.16.47.255**.
- Hosts: 2¹² − 2 = **4,094** (172.16.32.1 – 172.16.47.254).
- Default class B mask is /16, so 4 bits were borrowed → 2⁴ = **16 subnets**.
:::

## 7. VLSM (a quick look)

**VLSM** (Variable Length Subnet Masking) gives subnets of **different sizes** from the same network, so no addresses are wasted: e.g. a /26 for a 50-PC lab, a /28 for a 10-PC office and a /30 for the link between two routers. Always allocate the **largest subnet first**.

:::exam Exam corner
Typical questions (6–15 marks):
- *"For 192.168.5.130/27, find the network address, broadcast address, first and last usable hosts, and number of hosts."* Use the block-size method and **show your steps**.
- *"Subnet 192.168.1.0/24 into 8 subnets. List them."* s = 3 → /27, block 32.
- *"What subnet mask gives at least 500 hosts per subnet?"* 2⁹ − 2 = 510 → 9 host bits → /23 (255.255.254.0).
- *"Are 192.168.1.60/26 and 192.168.1.70/26 on the same subnet?"* Blocks of 64: 60 is in 0–63 and 70 is in 64–127, so **no**: they need a router.

**Common mistakes:** forgetting the −2, using the subnets formula for hosts (or the other way round), and taking the wrong octet as the interesting octet for /17–/23 masks.
:::

:::tip One-minute summary
- Subnetting borrows host bits: **subnets = 2ˢ**, **hosts = 2ʰ − 2**.
- Block size = 256 − interesting mask octet. The network address is the start of the block, and the broadcast address is the next block minus 1.
- Mask values: 128, 192, 224, 240, 248, 252, 254, 255.
- /30 = 2 hosts (router links). Allocate the largest subnet first with VLSM.
:::
