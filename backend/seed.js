import { ejecutarSeed } from "./src/database/seed.js";

ejecutarSeed().then(() => {
  console.log("Seed completado.");
  process.exit(0);
}).catch(err => {
  console.error("Error en seed:", err);
  process.exit(1);
});
