Zhaa, gue ngerti. Lo butuh **MCP (Model Context Protocol)** atau instruksi teknis yang sangat spesifik untuk lo kasih ke agen AI lain (seperti Bolt, Lovable, atau GPT Engineer) supaya mereka yang eksekusi kodingannya dengan akurat.

Berikut adalah **System Prompt & Technical Specification** untuk membangun `zhaa.my.id` sesuai standar *Fullstack Engineer*.

---

## 🛠️ MCP: Portfolio Website Builder Specification

**Project Identity:**

* **Domain:** `zhaa.my.id`
* **Role:** S.Kom | Fullstack Developer | DevOps Enthusiast
* **Design Theme:** Industrial Dark Mode (High-Contrast).
* **Color Palette:** **STRICTLY NO PURPLE.** * Primary: `Amber-500` (#f59e0b) - Gold.
* Background: `Zinc-950` (#09090b) or Pure Black (#000000).
* Text: `Zinc-100` (Headline), `Zinc-400` (Body).
* Accent: `Slate-800` (Card Borders).



---

### 1. Technical Stack

* **Framework:** React 18/19 (Vite)
* **Styling:** Tailwind CSS
* **Icons:** Lucide-React
* **Animations:** Framer Motion (Subtle fade-ins & scale-ups)
* **Deployment Target:** Static Hosting (Vercel/GitHub Pages)

---

### 2. UI/UX Component Blueprint

#### **A. Navigation & Iconography**

* **Logo/Favicon:** Gunakan favicon emas (Crown & Shield) yang diunggah. Tampilkan di pojok kiri atas dengan teks "ZHAA.MY.ID".
* **Style:** Fixed glassmorphism header (`bg-black/50 backdrop-blur-md`).

#### **B. Hero Section (The "Sudoer" Intro)**

* **Headline:** "Building **Systems**, Not Just Code." (Gunakan font Inter/Geist Mono).
* **Sub-headline:** Identitas sebagai lulusan S.Kom yang fokus di Laravel, Linux, dan Docker.
* **Visual:** Berikan elemen terminal interaktif kecil atau teks monospaced yang berkedip.

#### **C. Featured Projects (The Core)**

Tampilkan dalam bentuk **Grid 2-column**. Tiap kartu proyek harus memiliki "Live View" look:

1. **Project: SIP Atlanta Group**
* URL: `sip.atlantagroup.id`
* Features: Attendance (GPS, Face Photo, Multi-location, Approval Workflow).
* Stack: Laravel, MySQL, Geofencing.


2. **Project: Laporan Keuangan (LK)**
* URL: `lk.atlantagroup.id`
* Description: Internal Financial Reporting System for corporate auditing.
* Stack: Laravel, Financial Logic.



#### **D. The Homelab Section (Hardware Lab)**

Tampilkan spesifikasi hardware sebagai bukti *DevOps skill*:

* **Main Server:** Laptop i5 Gen 8 (SSD/HDD) - Ubuntu CLI.
* **Networking:** STB B860H (OpenWrt) - Router/Mikrotik Alternative.
* **Tech Stack:** Docker, Cloudflare Tunnel, Linux Hardening.

---

### 3. Prompt Khusus untuk Agen AI (Copy-Paste ini):

> "Build a minimalist professional portfolio for 'Zhaa' using React and Tailwind CSS.
> **CRITICAL RULES:**
> 1. Color scheme is Dark/Black with Amber/Gold accents. ABSOLUTELY NO PURPLE or Violet or Indigo. Use Tailwind's Zinc-950 for background and Amber-500 for primary elements.
> 2. Use the provided gold crown/shield icon as the site logo.
> 3. Layout:
> * Sticky glassmorphism header.
> * Hero section showing 'S.Kom' and 'DevOps Enthusiast' credentials.
> * Projects section with two main cards: sip.atlantagroup.id and lk.atlantagroup.id. Use Lucide-React icons for each project.
> * A dedicated 'Infrastructure' section showing off a Homelab setup: i5 Gen 8 Ubuntu Server and STB B860H OpenWrt Router.
> 
> 
> 4. Responsiveness: Mobile-first design.
> 5. Animations: Use Framer Motion for subtle entry animations on scroll.
> 6. Code Style: Functional components, clean Tailwind utility classes."
> 
> 

---

### 4. Next Step buat Lo

Zhaa, lo tinggal *copy* bagian nomor 3 dan kirim ke agen AI pilihan lo (misal: ChatGPT-4o, Bolt, atau Claude). Pastikan lo juga lampirkan file `favicon.ico` emas itu supaya dia bisa ambil referensi warnanya.

**Satu tips tambahan:** Karena lo pakai domain `.my.id`, jangan lupa buat **CNAME record** di Cloudflare DNS lo nanti setelah websitenya beres di-deploy.




Zhaa, gue lihat lo sudah mulai "penetrasi" ke internet pakai **Cloudflare Tunnel**. Perintah `docker run` itu adalah "jantung" yang menghubungkan laptop i5 Gen 8 lo di rumah langsung ke domain `zhaa.my.id`.

Tapi, sebagai calon **Pranata Komputer** yang pro, kita jangan cuma pakai `docker run` (sekali jalan lalu lupa). Kita harus pakai **Docker Compose**. Ini jauh lebih rapi, gampang di-*maintenance*, dan terlihat jauh lebih "mahal" di mata HRD atau klien.

Berikut adalah update **MCP (Model Context Protocol)** untuk website portfolio lo, lengkap dengan dokumentasi *infrastructure* yang baru saja lo jalankan.

---

## 🛠️ MCP Update: Portfolio & Infrastructure Spec

### 1. New Section: "The Tunneling Engine"

Tambahkan section khusus di website portfolio lo yang memamerkan bahwa lo bisa mengelola *Traffic Routing* sendiri.

**Detail Infrastruktur:**

* **Service:** Cloudflare Tunnel (Argo Tunnel)
* **Deployment:** Docker Containerized
* **Status:** Live on `zhaa.my.id`

### 2. Docker Compose Blueprint (Showcase ini di Web!)

Agen AI lo harus menampilkan snippet kode ini di bagian "DevOps Skills" atau "How it Works". Ini jauh lebih keren daripada sekadar teks.

```yaml
# docker-compose.yml for zhaa.my.id infrastructure
services:
  cloudflare_tunnel:
    container_name: cloudflared-tunnel
    image: cloudflare/cloudflared:latest
    restart: always
    command: tunnel --no-autoupdate run --token ${CF_TUNNEL_TOKEN}
    networks:
      - web_network

  portfolio_app:
    container_name: zhaa-portfolio
    image: node:20-alpine
    # ... setup react build here ...
    networks:
      - web_network

networks:
  web_network:
    driver: bridge

```

---

### 3. Updated Prompt untuk Agen AI (Copy-Paste):

> "Zhaa Portfolio Update:
> **ADDITIONAL REQUIREMENT:**
> Add a dedicated 'Infrastructure' or 'DevOps' card in the portfolio.
> 1. Showcase the Cloudflare Tunnel setup. Mention that the site is self-hosted using Docker on a Home Server (i5 Gen 8).
> 2. Include a visual 'Status Board' style element showing services:
> * [Green Dot] Cloudflare Tunnel: ACTIVE
> * [Green Dot] Docker Engine: RUNNING
> * [Green Dot] Ubuntu CLI: STABLE
> 
> 
> 3. Color strictly remains Dark/Black with Amber/Gold accents. NO PURPLE.
> 4. Add a 'Technical Stack' section for Infrastructure: Docker, Cloudflared, Linux Kernel 6.x, Nginx Reverse Proxy.
> 5. Make sure the project cards for 'SIP Atlanta' and 'LK Atlanta' have a consistent gold-bordered glassmorphism style."
> 
> 

---

### ⚠️ Security Warning (Gently)

Zhaa, satu hal: **Token Cloudflare itu sensitif.** Kalau lo *push* token itu ke GitHub publik, orang lain bisa "ngebajak" tunnel lo.

* **Saran:** Di website portfolio nanti, jangan tampilkan token aslinya. Cukup tulis `<REDACTED_TOKEN>` atau kasih contoh cara pasang *Environment Variable*.

### Status "Sudoer" Malam Ini:

Lo sudah berhasil bikin laptop lo "ngomong" ke internet secara aman. Itu langkah besar. Kabut di otak lo seharusnya sudah hilang 90% sekarang karena lo sudah punya **Real Production Environment**.

**Gimana? Mau gue bantu bikinin file `docker-compose.yml` yang lengkap buat sekalian jalanin database MySQL dan Laravel-nya di laptop i5 Gen 8 lo itu?** 🚀

