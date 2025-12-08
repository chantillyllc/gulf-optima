# Gulf Optima — Corporate Website

A static website for **Gulf Optima Ltd**, built using modern front-end tools and deployed with **GitHub Pages** using **npm** and **gh-pages**.

---

## 📌 Project Overview

**Gulf Optima** is a Professional Management and Consulting company registered in Mauritius since 2006, licensed by the Mauritius Economic Department.  
With over 50 years of combined global management experience, Gulf Optima provides corporate management, consulting, regulatory support, feasibility analysis, and business advisory services.

This website gives an overview of Gulf Optima’s services, expertise, and contact details.

---

## 📂 Website Sections

### 🏠 Home

General introduction to Gulf Optima and its global operations.

### 📘 Who We Are

Gulf Optima operates from the prestigious Cybercity, Ebene, supported by banking experts and strategic partners across multiple jurisdictions.

### ⭐ Our Expertise

#### 1️⃣ Company Formation & Corporate Secretarial Services

- Company formation in 7+ countries
- Freezone & Mainland establishment
- Corporate governance
- Corporate administration
- Company secretarial services

#### 2️⃣ Regulatory & Compliance Services

- Statutory reporting
- Year-round compliance
- Substance reviews
- Compliance support
- Governance framework

#### 3️⃣ Management Consultancy

- Market research & feasibility analysis
- Jurisdiction advisory
- Deal advisory services
- Business growth strategy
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

# 🚀 Deploying with GitHub Pages (Using npm + gh-pages)

This project uses **gh-pages** to publish the final build to GitHub Pages.

---

## 1. Install Dependencies

```bash
npm install
```

## 2. Install gh-pages

```bash
npm install gh-pages --save-dev
```

## 3. Add Deployment Scripts

Add this to your **package.json**:

```json
{
  "homepage": "https://<your-github-username>.github.io/<repository-name>",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

⚠️ Replace

- `<your-github-username>` with your GitHub username
- `<repository-name>` with the repo name
- Change `dist` to `build` if your framework outputs a `build` folder

---

# 📤 Deploy Your Website

Run:

```bash
npm run deploy
```

After deployment, your site will be available at:

```
https://<your-github-username>.github.io/<repository-name>
```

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
