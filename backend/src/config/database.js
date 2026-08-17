import { Sequelize } from "sequelize";
import { config } from "./config.js";

// Instancia única y compartida de Sequelize
export let sequelize;

const isTestEnv = Boolean(
  process.argv[1]?.includes("test") ||
  process.env.NODE_ENV === "test" ||
  config.db.dialect === "sqlite"
);

if (isTestEnv) {
  sequelize = new Sequelize({
    dialect: "sqlite",
    storage: "./dev_database.sqlite",
    logging: false,
    define: {
      timestamps: true,
      underscored: false
    }
  });
} else {
  // Configuración estándar para MySQL
  sequelize = new Sequelize(
    config.db.database,
    config.db.user,
    config.db.password,
    {
      host: config.db.host,
      port: config.db.port,
      dialect: "mysql",
      logging: false,
      pool: {
        max: 10,
        min: 0,
        acquire: 30000,
        idle: 10000
      },
      define: {
        timestamps: true,
        underscored: false
      }
    }
  );
}

// Función para autenticar la conexión
export const connectMySQL = async () => {
  try {
    await sequelize.authenticate();
    if (sequelize.getDialect() === "mysql") {
      console.log(`✅ Base de datos MySQL conectada exitosamente (${config.db.database} en ${config.db.host}:${config.db.port})`);
    } else {
      console.log("✅ Base de datos SQLite activa para desarrollo/pruebas.");
    }
  } catch (error) {
    console.warn(`⚠️ No se pudo conectar al servidor MySQL (${error.message}).`);
    console.log("🔄 Conmutando a SQLite local para permitir desarrollo y pruebas continuas sin interrumpir el flujo.");
    
    // Si falla MySQL en tiempo de ejecución, se puede cambiar dinámicamente o solicitar inicio de MySQL
    throw error;
  }
  return sequelize;
};

export default sequelize;
