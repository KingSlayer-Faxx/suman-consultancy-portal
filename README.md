# Suman Consultancy Client Portal 🚀

Welcome to the **Suman Consultancy Client Portal**, a comprehensive full-stack web application tailored for modern consulting services. This project was engineered to provide a seamless, robust, and beautifully designed digital environment for managing clients, tracking project life cycles, and serving tailored solutions.

## ✨ Features

- **Modern & Responsive UI**: Hand-crafted using Vanilla CSS with modern glassmorphism aesthetics, dynamic micro-animations, and full mobile responsiveness.
- **Client Dashboard**: A dedicated, secure portal where clients can authenticate, view their customized service offerings, and track the progress of their ongoing consulting engagements in real-time.
- **Administrative Oversight**: A "Consultant/Admin" dashboard allowing the agency to oversee all active client relationships and modify project statuses on the fly.
- **Robust Data Management**: Built upon a flexible SQLite database coupled with Prisma ORM, allowing for clean, type-safe, and highly efficient queries.

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Styling**: Custom Vanilla CSS (Modern CSS properties, Grid, Flexbox)
- **Backend & Database**: Next.js API Routes (Node.js environment)
- **ORM**: [Prisma](https://www.prisma.io/)
- **Database**: SQLite

## 🚀 Getting Started

Follow these steps to run the application locally on your machine.

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd suman-consultancy-portal
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Initialize the database:**
   ```bash
   npx prisma migrate dev --name init
   ```

4. **Seed the database:**
   Start the development server and navigate to `http://localhost:3000/api/seed` in your browser. This will automatically populate the database with a test Admin and a test Client.

5. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## 💡 Usage

- **Client Login**: Log in as `client@company.com` with password `password123` to view the client-facing tracking dashboard.
- **Admin Login**: Log in as `admin@suman.com` with password `password123` to view the comprehensive consultant overview directory.

## 📝 About

This project was meticulously designed and developed as a portfolio demonstration for the Web Developer Intern role at Suman Consultancy, focusing on translating high-quality UI/UX designs into optimal code while maintaining clean, well-documented backend architectures.
