import express from "express";
import cors from "cors";
import routeRoutes from "./routes/routeRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server is alive");
});

app.get("/api/status", (req, res) => {
  res.json({
    ok: true,
    message: "Frontend and backend are connected successfully.",
  });
});

app.use("/api", routeRoutes);

export default app;
