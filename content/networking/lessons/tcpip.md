# TCP/IP, Ports & Protocols

:::hook The model the Internet actually runs on
The OSI model is the textbook map. The Internet actually runs on the **TCP/IP** protocol suite, named after its two most important protocols. When you open a web page, your phone uses DNS to find the server, TCP to set up a reliable connection, IP to route the packets, and HTTP to ask for the page.
:::

## 1. The TCP/IP model

| TCP/IP layer | Matches OSI layers | Protocols |
|---|---|---|
| **Application** | 7 Application, 6 Presentation, 5 Session | HTTP(S), FTP, SMTP, POP3, IMAP, DNS, DHCP, SSH, Telnet |
| **Transport** (host-to-host) | 4 Transport | **TCP**, **UDP** |
| **Internet** | 3 Network | **IP**, ICMP, ARP |
| **Network Access** (link) | 2 Data Link, 1 Physical | Ethernet, Wi-Fi, PPP |

<figure class="figure figure-diagram"><img src="images/networking/osi-tcpip.svg" alt="The seven OSI layers beside the four TCP/IP layers: Application covers OSI 5 to 7, Transport is 4, Internet is 3, Network Access covers 1 and 2" loading="lazy"><figcaption><strong>How the four TCP/IP layers line up with the seven OSI layers.</strong></figcaption></figure>

(Some books split Network Access into Data Link and Physical, giving 5 layers.)

**OSI vs TCP/IP:** OSI has **7** layers and is a theoretical **reference** model (ISO, 1984). TCP/IP has **4** layers and is the **practical** model the Internet uses (US Department of Defense, 1970s). TCP/IP came first, and OSI is used mainly for teaching and troubleshooting.

## 2. TCP vs UDP

| | **TCP** (Transmission Control Protocol) | **UDP** (User Datagram Protocol) |
|---|---|---|
| Connection | **connection-oriented**: sets up a connection first (3-way handshake) | **connectionless**: just sends |
| Reliability | **reliable**: acknowledgements, re-sends lost segments | **unreliable**: no acknowledgements, no re-sending |
| Order | puts segments back in **order** (sequence numbers) | no ordering |
| Flow control | yes (windowing) | no |
| Speed and overhead | slower, bigger header (20 bytes) | **faster**, small header (8 bytes) |
| Used for | web, email, file transfer: everything that must arrive complete | video streaming, voice calls, online games, DNS queries: speed matters more than a lost packet |

### The TCP three-way handshake

1. Client → server: **SYN** ("I'd like to connect, my sequence number is x")
2. Server → client: **SYN-ACK** ("OK, got x, my sequence number is y")
3. Client → server: **ACK** ("got y")

Now data can flow. The connection is closed with **FIN** messages.

## 3. Port numbers

The IP address gets data to the right **computer**. The **port number** gets it to the right **program** on that computer. An IP address plus a port, e.g. `142.250.1.1:443`, is a **socket**.

- **Well-known ports**: 0–1023 (standard services)
- **Registered ports**: 1024–49151
- **Dynamic/private ports**: 49152–65535 (temporary ports chosen by clients)

| Protocol | Port | Transport | Purpose |
|---|---|---|---|
| FTP | **20, 21** | TCP | file transfer (20 data, 21 control) |
| SSH | **22** | TCP | secure remote login |
| Telnet | **23** | TCP | remote login (insecure, plain text) |
| SMTP | **25** | TCP | **sending** email |
| DNS | **53** | UDP (and TCP) | names → IP addresses |
| DHCP | **67, 68** | UDP | automatic IP configuration |
| HTTP | **80** | TCP | web pages |
| POP3 | **110** | TCP | **downloading** email (removes it from the server) |
| IMAP | **143** | TCP | reading email that **stays on the server** (syncs across devices) |
| SNMP | 161 | UDP | network monitoring |
| HTTPS | **443** | TCP | secure (encrypted) web |
| RDP | 3389 | TCP | Windows Remote Desktop |

## 4. Key protocols explained

- **IP** (Internet Protocol): addresses and routes packets between networks. It is **connectionless and best-effort**: it doesn't guarantee delivery (TCP does that).
- **ICMP**: error and control messages. `ping` uses ICMP echo request/reply to test whether a host is reachable, and `tracert`/`traceroute` shows each router on the path.
- **ARP** (Address Resolution Protocol): finds the **MAC address** for a known **IP address** on the local network ("Who has 192.168.1.1? Tell me your MAC").
- **DHCP**: automatically gives devices an IP address, subnet mask, default gateway and DNS server. The process is **DORA**: **D**iscover → **O**ffer → **R**equest → **A**cknowledge.
- **DNS**: the Internet's phone book. It translates names like `www.ug.edu.gh` into IP addresses.

## 5. Useful commands

| Command (Windows) | Shows or does |
|---|---|
| `ipconfig` / `ipconfig /all` | your IP address, mask, gateway, DNS, MAC address |
| `ping 8.8.8.8` | is that host reachable, and how fast? |
| `tracert google.com` | every router (hop) on the path |
| `nslookup google.com` | asks DNS for the IP address |
| `arp -a` | the IP → MAC table your PC has learned |
| `netstat -an` | open connections and ports |

:::exam Exam corner
- *"Compare the OSI and TCP/IP models"*, with a diagram mapping the layers.
- *"Distinguish TCP and UDP"*, with two applications of each.
- *"Explain the TCP three-way handshake."*
- *"State the port numbers of HTTP, HTTPS, FTP, SMTP, DNS."*
- *"Explain the DHCP DORA process"* and *"the role of DNS"*.
- *"Distinguish POP3 and IMAP."*
:::

:::tip One-minute summary
- TCP/IP: Application, Transport, Internet, Network Access (4 layers).
- TCP: connection-oriented, reliable, ordered (SYN, SYN-ACK, ACK). UDP: connectionless, fast, no guarantees.
- Ports: FTP 20/21, SSH 22, Telnet 23, SMTP 25, DNS 53, DHCP 67/68, HTTP 80, POP3 110, IMAP 143, HTTPS 443.
- ARP: IP → MAC. DHCP: automatic addressing (DORA). DNS: name → IP. ICMP: ping.
:::
