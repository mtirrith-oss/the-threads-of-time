import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("legarage.db");

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT UNIQUE,
    role TEXT DEFAULT 'buyer',
    verified INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS vehicles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    title TEXT,
    slug TEXT,
    description TEXT,
    price REAL,
    year INTEGER,
    make TEXT,
    model TEXT,
    body_type TEXT,
    fuel_type TEXT,
    transmission TEXT,
    mileage INTEGER,
    location TEXT,
    status TEXT DEFAULT 'available',
    price_score TEXT,
    primary_image TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS vehicle_images (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    vehicle_id INTEGER,
    image_path TEXT,
    is_primary INTEGER DEFAULT 0,
    FOREIGN KEY(vehicle_id) REFERENCES vehicles(id)
  );
`);

// Seed Data
const userCount = db.prepare("SELECT COUNT(*) as count FROM users").get().count;
if (userCount === 0) {
  db.prepare("INSERT INTO users (name, email, role, verified) VALUES (?, ?, ?, ?)").run(
    "Alex Rivera", "alex@legarage.com", "seller", 1
  );
  db.prepare("INSERT INTO users (name, email, role, verified) VALUES (?, ?, ?, ?)").run(
    "LeGarage Official", "official@legarage.com", "admin", 1
  );
  
  const sellerId = 1;
  const legarageId = 2;
  const vehicles = [
    {
      title: "2023 BMW M4 Competition",
      make: "BMW",
      model: "M4",
      price: 82900,
      year: 2023,
      mileage: 4250,
      body_type: "Coupe",
      fuel_type: "Petrol",
      transmission: "Automatic",
      price_score: "Great Deal",
      primary_image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "1992 Porsche 911 Carrera",
      make: "Porsche",
      model: "911",
      price: 124500,
      year: 1992,
      mileage: 62100,
      body_type: "Coupe",
      fuel_type: "Petrol",
      transmission: "Manual",
      price_score: "Fair Price",
      primary_image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "2022 Tesla Model 3",
      make: "Tesla",
      model: "Model 3",
      price: 38200,
      year: 2022,
      mileage: 15400,
      body_type: "Sedan",
      fuel_type: "Electric",
      transmission: "Automatic",
      price_score: "Good Deal",
      primary_image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "2021 Audi RS6 Avant",
      make: "Audi",
      model: "RS6",
      price: 105000,
      year: 2021,
      mileage: 21800,
      body_type: "Wagon",
      fuel_type: "Petrol",
      transmission: "Automatic",
      price_score: "Great Deal",
      primary_image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&q=80&w=800"
    }
  ];

  const insertVehicle = db.prepare(`
    INSERT INTO vehicles (user_id, title, make, model, price, year, mileage, body_type, fuel_type, transmission, price_score, primary_image)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  vehicles.forEach((v, i) => {
    // Make the Audi a LeGarage listing
    const ownerId = v.make === "Audi" ? legarageId : sellerId;
    insertVehicle.run(ownerId, v.title, v.make, v.model, v.price, v.year, v.mileage, v.body_type, v.fuel_type, v.transmission, v.price_score, v.primary_image);
  });
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/market-data", (req, res) => {
    const { make, model } = req.query;
    if (!make || !model) {
      return res.status(400).json({ error: "Make and model are required" });
    }
    
    // In a real app, this would query a large historical database or an external API
    // Here we calculate the average from our current database
    const stats = db.prepare(`
      SELECT AVG(price) as avg_price, COUNT(*) as count 
      FROM vehicles 
      WHERE make = ? AND model = ?
    `).get(make, model);

    res.json({
      avg_price: stats.avg_price || 0,
      count: stats.count || 0
    });
  });

  app.get("/api/vehicles", (req, res) => {
    const vehicles = db.prepare(`
      SELECT v.*, u.verified as seller_verified, u.name as seller_name, u.email as seller_email
      FROM vehicles v
      JOIN users u ON v.user_id = u.id
      ORDER BY v.created_at DESC
    `).all();
    
    // Calculate price scores based on market data
    const vehiclesWithScores = vehicles.map(v => {
      const stats = db.prepare(`
        SELECT AVG(price) as avg_price 
        FROM vehicles 
        WHERE make = ? AND model = ?
      `).get(v.make, v.model);
      
      const avg = stats.avg_price || v.price;
      const ratio = v.price / avg;
      
      let score = "Fair Price";
      if (ratio < 0.9) score = "Great Deal";
      else if (ratio < 1.0) score = "Good Deal";
      else if (ratio < 1.1) score = "Fair Price";
      else score = "High Price";

      return { 
        ...v, 
        price_score: score,
        is_legarage: v.seller_email === "official@legarage.com",
        is_verified: v.seller_verified === 1
      };
    });

    res.json(vehiclesWithScores);
  });

  app.get("/api/vehicles/:id", (req, res) => {
    const vehicle = db.prepare(`
      SELECT v.*, u.verified as seller_verified, u.name as seller_name, u.email as seller_email
      FROM vehicles v
      JOIN users u ON v.user_id = u.id
      WHERE v.id = ?
    `).get(req.params.id);

    if (vehicle) {
      const stats = db.prepare(`
        SELECT AVG(price) as avg_price 
        FROM vehicles 
        WHERE make = ? AND model = ?
      `).get(vehicle.make, vehicle.model);
      
      const avg = stats.avg_price || vehicle.price;
      const ratio = vehicle.price / avg;
      
      let score = "Fair Price";
      if (ratio < 0.9) score = "Great Deal";
      else if (ratio < 1.0) score = "Good Deal";
      else if (ratio < 1.1) score = "Fair Price";
      else score = "High Price";

      res.json({ 
        ...vehicle, 
        price_score: score,
        is_legarage: vehicle.seller_email === "official@legarage.com",
        is_verified: vehicle.seller_verified === 1
      });
    } else {
      res.status(404).json({ error: "Vehicle not found" });
    }
  });

  app.post("/api/vehicles", (req, res) => {
    const { title, make, model, price, year, mileage, body_type, fuel_type, transmission } = req.body;
    const result = db.prepare(`
      INSERT INTO vehicles (user_id, title, make, model, price, year, mileage, body_type, fuel_type, transmission, primary_image)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(1, title, make, model, price, year, mileage, body_type, fuel_type, transmission, "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=800");
    
    res.json({ id: result.lastInsertRowid });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
