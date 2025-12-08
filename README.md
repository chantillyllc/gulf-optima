# Gulf Optima — Corporate Website (Next.js 15)

A static corporate website for **Gulf Optima Ltd**, built with **Next.js 15** and deployed on **GitHub Pages** using **npm** and **gh-pages**.

---

## 📌 Project Overview

**Gulf Optima Ltd** is a Professional Management and Consulting company established in Mauritius since 2006, licensed by the Mauritius Economic Department.

With over **50 years of combined international management experience**, Gulf Optima provides:

- Corporate management
- Regulatory support
- Market & feasibility analysis
- Business advisory & consulting

This website highlights Gulf Optima’s expertise, global operations, and contact details.

---

## 📂 Website Sections

### 🏠 Home

General introduction to Gulf Optima.

### 📘 Who We Are

Operating from Cybercity, Ebene, supported by banking experts and cross-jurisdiction partners.

### ⭐ Our Expertise

#### 1️⃣ Company Formation & Corporate Secretarial Services

- Incorporation in 7+ countries
- Freezone & mainland establishment
- Corporate governance
- Company secretarial services

#### 2️⃣ Regulatory & Compliance Services

- Statutory reporting
- Year-round compliance
- Substance reviews
- Governance framework

#### 3️⃣ Management Consultancy

- Market research & feasibility studies
- Jurisdiction advisory
- Deal advisory
- Business growth strategies
- Business introductions

---

## 📍 Contact Information

**Address:**  
Level 4, SBI Tower  
Cybercity, Ebene  
Republic of Mauritius

**Email:**  
info@gulfoptima.com

**© 2025 Gulf Optima Ltd**

---

# 🚀 Deployment (Next.js 15 → GitHub Pages)

This project uses **Next.js static export** and **gh-pages** to deploy the site to GitHub Pages.

---

## 1️⃣ Install project dependencies

```bash
npm install
```

## 2. Configure Next.js for Static Export

Create or update your next.config.js:

```/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: {
    unoptimized: true
  },
  basePath: "/<repository-name>",
  assetPrefix: "/<repository-name>/"
};

export default nextConfig;

```

⚠️ Replace

- `<your-github-username>` with your GitHub username

---

# 🛠 Local Development

```bash
npm run dev
```

(Or the equivalent command depending on your build tool.)

---

# 📝 License

This project is owned and copyrighted by  
**© 2025 Gulf Optima Ltd**.  
All rights reserved.
