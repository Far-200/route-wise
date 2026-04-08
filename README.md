# 🚚 RouteWise — Smart Delivery Route Optimizer

> ⚠️ **Status: Work In Progress (WIP)**

RouteWise is a full-stack web application that computes the **shortest delivery path** between locations using **Graph Traversal (Dijkstra’s Algorithm)**.

It demonstrates how core Data Structures & Algorithms concepts can be applied to solve real-world logistics problems.

---

## ✨ Features

- 🔍 Find shortest path between two locations
- ⚡ Fast computation using Dijkstra’s Algorithm
- 🧠 Graph-based route modeling (nodes + weighted edges)
- 🔄 Swap start and end locations instantly
- 📊 Clean UI with real-time results
- 🌐 Full-stack architecture (React + Node.js)

---

## 🧠 How It Works

1. Locations are represented as **nodes**
2. Roads are represented as **edges with weights (distance)**
3. A graph is built from this data
4. Dijkstra’s Algorithm is applied to compute:
   - Shortest distance
   - Optimal path

---

## 🛠️ Tech Stack

### Frontend

- React (Vite)
- CSS (custom styling)

### Backend

- Node.js
- Express.js

### Core Logic

- Graph representation (Adjacency List)
- Dijkstra’s Algorithm

---

## 📁 Project Structure

```
routewise/
│
├── frontend/          # React UI
├── backend/           # Express API
│   ├── src/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   └── data/
│
└── README.md
```

---

## 🚀 Getting Started

### 1. Clone the repo

```
git clone https://github.com/your-username/routewise.git
cd routewise
```

---

### 2. Setup Backend

```
cd backend
npm install
npm run dev
```

Server runs at:

```
http://localhost:5000
```

---

### 3. Setup Frontend

```
cd frontend
npm install
npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

---

## 📡 API Endpoint

### Get Shortest Route

```
GET /api/route?start=WH&end=C
```

### Example Response

```json
{
  "start": "WH",
  "end": "C",
  "distance": 9,
  "path": ["WH", "A", "C"]
}
```

---

## 🧪 Example

Input:

```
Start: WH
End: C
```

Output:

```
WH → A → C
Distance: 9
```

---

## 🚧 Roadmap

- [ ] Traffic-based dynamic weights
- [ ] Blocked routes / road closures
- [ ] Graph visualization (nodes & edges)
- [ ] Multiple warehouse support
- [ ] Route history tracking
- [ ] Deployment (Vercel + Render)

---

## 🎯 Why This Project

Most students learn graph algorithms theoretically.

RouteWise demonstrates how those concepts can be applied in:

- Logistics
- Delivery optimization
- Navigation systems

---

## 🧑‍💻 Author

**Farhaan Khan**

- GitHub: [https://github.com/Far-200](https://github.com/Far-200)
- Portfolio: [https://farhaankhan.dev](https://farhaankhan.dev)

---

## 📜 License

MIT License

---

> Built with curiosity, debugging pain, and a little bit of chaos 😌
