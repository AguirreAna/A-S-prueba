import express from "express";
import authRoutes from "./src/routes/auth.routes.js";
import cuidadorRoutes from "./src/routes/cuidador.routes.js";

const app = express();
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/cuidadores", cuidadorRoutes);

app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});
