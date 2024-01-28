import path from "path";
import { fileURLToPath } from "url";
import { drizzle } from "drizzle-orm/mysql2";
import { migrate } from "drizzle-orm/mysql2/migrator";
import * as mysql from "mysql2/promise";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const startMigration = async () => {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
  });

  const db = drizzle(connection);

  await migrate(db, { migrationsFolder: __dirname });

  connection.destroy();
}

startMigration()
  .then(() => console.log("[Database Migrator] Successfully migrated !"))
  .catch((err) => console.log("[Database Migrator] Error while migrating :", err))
