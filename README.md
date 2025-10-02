
# ⚡ Energy Consumption Dashboard

A sleek and minimal **React + Tailwind CSS** dashboard to visualize daily energy usage. Built as a demonstration project to showcase full-stack readiness and UI/UX skills.

---

## 🚀 Features
- 📊 **Daily Usage Chart** – Line chart showing kWh consumption trends.
- 🔢 **Total Consumption** – Displays the sum of all usage.
- 💰 **Estimated Cost** – Calculates cost (R2.50/kWh).
- 📱 **Responsive Design** – Mobile and desktop friendly.
- 🎨 **Modern UI** – Tailwind styling with clean cards and shadows.

---

## 🛠️ Tech Stack
- React
- Tailwind CSS
- Recharts

---

## 📦 Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/yourusername/energy-dashboard.git
cd energy-dashboard
```

### 2️⃣ Install dependencies
```bash
npm install react react-dom recharts
npm install -D tailwindcss postcss autoprefixer
```

### 3️⃣ Initialize Tailwind CSS
```bash
npx tailwindcss init -p
```

Update **tailwind.config.js**:
```js
content: [
  "./index.html",
  "./src/**/*.{js,ts,jsx,tsx}",
],
```

In **src/index.css**, add:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### 4️⃣ Start development server
```bash
npm run dev
```

### 5️⃣ Build for production
```bash
npm run build
```

---

## 📂 Project Structure
```
energy-dashboard/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   └── EnergyDashboard.jsx   # Main dashboard component
│   ├── App.jsx                   # Root app file
│   ├── index.css                 # Tailwind imports
│   └── main.jsx                  # React entry point
├── package.json
├── tailwind.config.js
└── README.md
```

---

## 📊 Demo Data Example
```json
[
  { "date": "2025-09-25", "kWh": 12 },
  { "date": "2025-09-26", "kWh": 15 },
  { "date": "2025-09-27", "kWh": 10 },
  { "date": "2025-09-28", "kWh": 20 },
  { "date": "2025-09-29", "kWh": 14 },
  { "date": "2025-09-30", "kWh": 18 },
  { "date": "2025-10-01", "kWh": 22 }
]
```

---

## 🌍 Deployment
- Push to GitHub
- Import repo into [Vercel](https://vercel.com/)
- Click **Deploy** 🚀

---

## 👤 Author
**Makhubele Langavi**  
📧 mlangaviclyde@gmail.com  
🌐 [Portfolio](http://langavi-portfolio.vercel.app/)