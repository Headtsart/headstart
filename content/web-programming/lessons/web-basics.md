# How the Web Works

:::hook What happens when you press Enter?
You type `jumia.com.gh` and press Enter. Within a second, a page of photos, prices and buttons appears. In that second your phone found a computer somewhere in the world, asked it for the page, received hundreds of files, and assembled them on your screen.

Before writing a single line of code, it helps to know who is talking to whom, because every language in this course runs on one side of that conversation or the other.
:::

## 1. The Internet vs the Web

:::plain In simple words
- The **Internet** is the **roads**: a worldwide network of connected computers and cables.
- The **World Wide Web** is **one service that travels on those roads**: pages linked together and viewed in a browser. Email, WhatsApp and online games also use the Internet, but they aren't "the web".
- The web was invented by **Tim Berners-Lee** in **1989** at CERN.
:::

<figure class="figure figure-small"><img src="images/web-programming/tim-berners-lee.jpg" alt="Portrait photo of Sir Tim Berners-Lee smiling" loading="lazy"><figcaption><strong>Sir Tim Berners-Lee</strong> invented the World Wide Web in 1989 at CERN, including the first browser, web server and HTML. <span class="credit">Photo: Paul Clarke, CC BY-SA 4.0</span></figcaption></figure>

## 2. Clients and servers

:::formal The client-server model
| | Client | Server |
|---|---|---|
| What it is | The device and program that **asks** (your browser: Chrome, Firefox, Safari) | A computer that is always on and **answers** requests |
| Example software | browser | web server software: **Apache**, **Nginx**, IIS |
| Languages that run there | HTML, CSS, JavaScript | PHP, Python, Node.js, Java, plus a database such as MySQL |
:::

**One request, step by step:**

1. You type a **URL**. The browser asks a **DNS** server: "what is the **IP address** of `jumia.com.gh`?" (DNS is the phone book of the Internet: it turns names into numbers like `104.18.20.5`.)
2. The browser sends an **HTTP request** to that IP address: `GET /index.html`.
3. The server finds the file, or **runs a program** (PHP) that builds the page from a database, and sends back an **HTTP response**: a status code plus the HTML.
4. The browser reads the HTML, requests the extra files it mentions (CSS, JavaScript, images), and **renders** the page.

<figure class="figure figure-diagram"><img src="images/web-programming/client-server.svg" alt="The browser asks DNS for the IP address, sends an HTTP GET request to the web server, and gets back a 200 OK response containing HTML" loading="lazy"><figcaption><strong>One page load, step by step:</strong> DNS lookup, HTTP request, HTTP response, render.</figcaption></figure>

## 3. HTTP, HTTPS and status codes

**HTTP** (HyperText Transfer Protocol) is the language of requests and responses. **HTTPS** is HTTP **encrypted** with SSL/TLS (the 🔒 padlock), so nobody between you and the server can read passwords or card numbers.

| Method | Meaning |
|---|---|
| `GET` | fetch something (a page, an image, search results) |
| `POST` | send data to be processed (a login form, a payment) |
| `PUT` / `DELETE` | update / delete something (used by APIs) |

| Status code | Meaning |
|---|---|
| **200** OK | it worked |
| **301** Moved Permanently | the page has a new address |
| **404** Not Found | no such page |
| **403** Forbidden | you're not allowed |
| **500** Internal Server Error | the server's program crashed |

## 4. Anatomy of a URL

`https://www.wiuc-ghana.edu.gh:443/courses/it.php?level=200#fees`

<figure class="figure figure-diagram"><img src="images/web-programming/url-anatomy.svg" alt="The URL https://www.wiuc-ghana.edu.gh/courses/it.php?level=200#fees split into protocol, subdomain, domain name, TLD, path, query string and fragment" loading="lazy"><figcaption><strong>Anatomy of a URL.</strong></figcaption></figure>

| Part | Example | Meaning |
|---|---|---|
| Protocol (scheme) | `https://` | how to talk to the server |
| Subdomain | `www` | |
| Domain name | `wiuc-ghana.edu.gh` | the human-readable name, bought from a registrar |
| Top-level domain (TLD) | `.gh` (`.edu.gh`) | country or type: `.com`, `.org`, `.gh` |
| Port | `:443` | usually hidden: 80 for HTTP, 443 for HTTPS |
| Path | `/courses/it.php` | which file or page |
| Query string | `?level=200` | extra data sent to the server, `name=value` pairs joined by `&` |
| Fragment | `#fees` | a spot inside the page (never sent to the server) |

## 5. Static vs dynamic websites

| | Static | Dynamic |
|---|---|---|
| Pages | fixed HTML files, the same for every visitor | **built on the fly** by a server program, often from a database |
| Languages | HTML, CSS, (JavaScript) | plus PHP / Python / Node.js and MySQL |
| Examples | a CV page, a small company brochure site | Facebook, Jumia, a student portal, any site with logins |
| Pros | fast, cheap, simple, secure | personalised, users can add content, easy to update |

## 6. Front end, back end, full stack

- **Front end** (client side): what you **see and touch**. **HTML** = structure (the skeleton), **CSS** = presentation (the skin and clothes), **JavaScript** = behaviour (the muscles).
- **Back end** (server side): what happens **on the server**: **PHP**, the **database (MySQL)**, logins, payments.
- **Full-stack** developers do both. A classic stack is **LAMP**: **L**inux, **A**pache, **M**ySQL, **P**HP. On Windows, **XAMPP** or **WAMP** installs Apache, MySQL and PHP in one go so you can run PHP on your own laptop at `http://localhost`.

## 7. Tools you'll use

- A **code editor**: VS Code (free, with the "Live Server" extension), Sublime Text, Notepad++.
- A **browser** with **Developer Tools**: press **F12** to inspect HTML, edit CSS live, and read JavaScript errors in the Console.
- **Hosting:** a server to put your site on (shared hosting, or free options like GitHub Pages and Netlify for static sites) plus a **domain name**.
- **W3C** (World Wide Web Consortium) writes the HTML and CSS standards, and the W3C validator checks your code.

:::real Where you'll see this
- "404 Page Not Found" is the server's status code shown to you.
- The padlock in the address bar means HTTPS.
- Mobile money and bank sites are dynamic sites: the page you see is built from *your* account in the database.
:::

:::exam Exam corner
- *"Distinguish the Internet from the World Wide Web."*
- *"Explain the client-server model"*, with a labelled diagram: browser → request → server → response.
- *"Distinguish static and dynamic web pages"*, with examples.
- *"Identify the parts of this URL."*
- *"State the roles of HTML, CSS and JavaScript."* Structure, presentation, behaviour.
- *"What is a web server? Give two examples."* Apache, Nginx.
:::

:::tip One-minute summary
- Browser (**client**) sends an **HTTP request** → **server** sends a **response** (status code + content).
- **DNS** turns domain names into IP addresses. **HTTPS** = encrypted HTTP.
- URL = protocol + domain + path + query + fragment.
- Front end: HTML (structure), CSS (style), JavaScript (behaviour). Back end: PHP + MySQL.
:::
