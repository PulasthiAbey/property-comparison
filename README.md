# 🏡 Property Comparison App

A simple, interactive, and modular **Next.js application** designed to
compare real estate properties based on key metrics, performance
indicators, and AI‑style insights. This project demonstrates clean
architecture, API mocking, reusable components, and localStorage data
persistence.

---

## Public URL

> 👉 <https://property-comparison-32phxahfe-pulas-projects-b8141bfa.vercel.app/>

---

## 🚀 Getting Started

Follow these steps to get the app running locally.

---

### 1️⃣ Clone the Repository

```sh
git clone <git@github.com:PulasthiAbey/property-comparison.git>
cd property-comparison
```

---

### 2️⃣ Install Dependencies

```sh
npm install
```

---

### 3️⃣ Run the Development Server

```sh
npm run dev
```

Your app is now live at:

👉 <http://localhost:3000>

---

## 🧪 API Documentation

### **POST /api/compare-properties**

#### **Request Body**

```json
{
  "urls": ["https://example.com/prop1", "https://example.com/prop2"]
}
```

> Copy each URL individually and paste them in the input fields in the form itself

#### **Response Example**

```json
{
  "properties": [
    {
      "id": "123",
      "url": "...",
      "address": "...",
      "price": 650000,
      "bedrooms": 3,
      "metrics": {
        "equityGrowth": 80,
        "rentalYield": 6,
        "developmentPotential": 72,
        "demandVsSupply": 90,
        "vacancyRisk": 12
      },
      "overallScore": 87,
      "aiInsight": "This property has strong long-term growth potential..."
    }
  ]
}
```

---

## 🧠 How It Works (Architecture Overview)

### 1. User enters property URLs

### 2. Frontend sends them to `/api/compare-properties`

### 3. Mock API generates property data + metrics

### 4. Comparison saved in **localStorage**

### 5. UI renders tables, charts, and insights

This makes the app **fully client-side persistent** without needing a
real backend.

---

## 📂 Folder Structure

```py
    /src
      /pages
        index.tsx               // Saved comparisons
        new.tsx                 // New comparison form
        /comparison/[id].tsx    // Comparison details
        /api/compare-properties // Mock API
      /components               // UI components
      /lib                      // Helpers, mock generators, types
```

---

## 🖼 Screenshots (Replace with real images)

### **Home -- Saved Comparisons**

![Saved Comparisons Screenshot](/public/screenshots/HomePage.png)

### **New Comparison Form**

![New Comparison Screenshot](/public/screenshots/FormView1.png)
![New Comparison Screenshot](/public/screenshots/FormView2.png)
![New Comparison Screenshot](/public/screenshots/FormView3.png)

### **Comparison View**

![Comparison View Screenshot](/public/screenshots/DetailView1.png)

---

## ☁️ Deployment Guide (Vercel)

1. Go to <https://vercel.com/signup\>
2. Click **New Project**\
3. Import your GitHub repo\
4. Vercel auto-detects Next.js\
5. Click **Deploy**\
6. Your API route `/api/compare-properties` becomes a serverless
   function 🎉

---

## 🧼 Resetting Data

The app stores comparison sessions in **localStorage**.

To clear:

```js
localStorage.removeItem("property-comparisons");
```

Or via browser DevTools → Application → LocalStorage.

---

## 🤝 Contributing

1. Fork the repo\
2. Create a feature branch\
3. Commit your improvements\
4. Open a pull request

---

## 📄 License

MIT License © Pulasthi Aberathne

---
