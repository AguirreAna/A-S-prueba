import { Sequelize } from "sequelize";
import mysql from "mysql2/promise";
import { config } from "./config.js";

export let sequelize;

const isTestEnv = Boolean(
  process.argv[1]?.includes("test") ||
  process.env.NODE_ENV === "test" ||
  config.db.dialect === "sqlite"
);

const initSequelize = (dialect = "mysql") => {
  if (dialect === "sqlite") {
    return new Sequelize({
      dialect: "sqlite",
      storage: "./dev_database.sqlite",
      logging: false,
      define: {
        timestamps: true,
        underscored: false
      }
    });
  }

  return new Sequelize(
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
};

sequelize = initSequelize(isTestEnv ? "sqlite" : "mysql");

export const connectMySQL = async () => {
  if (isTestEnv) {
    await sequelize.authenticate();
    console.log("✅ Base de datos SQLite activa para pruebas/desarrollo.");
    return sequelize;
  }

  try {
    // 1. Intentar asegurar que la base de datos MySQL exista
    try {
      const connection = await mysql.createConnection({
        host: config.db.host,
        port: config.db.port,
        user: config.db.user,
        password: config.db.password
      });
      await connection.query(`CREATE DATABASE IF NOT EXISTS \`${config.db.database}\`;`);
      await connection.end();
    } catch (errDb) {
      // Ignorar si no tiene permisos de create database
    }

    // 2. Autenticar con Sequelize
    await sequelize.authenticate();
    console.log(`✅ Base de datos MySQL conectada exitosamente (${config.db.database} en ${config.db.host}:${config.db.port})`);
    return sequelize;
  } catch (error) {
    console.warn(`⚠️ No se pudo conectar al servidor MySQL (${error.message}).`);
    console.log("🔄 Conmutando a SQLite local para permitir desarrollo, registro y login sin interrupciones.");

    sequelize = initSequelize("sqlite");
    await sequelize.authenticate();
    console.log("✅ Base de datos SQLite local conectada exitosamente.");
    return sequelize;
  }
};

export default sequelize;
