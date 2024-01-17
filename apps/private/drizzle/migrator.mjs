import path from "path";
import fs from "fs/promises";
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

const fixSchemas = async () => {
  try {
    const files = await fs.readdir(__dirname);
    
    const sqlFiles = files.filter(file => path.extname(file) === '.sql');

    for (const file of sqlFiles) {
      const filePath = path.join(__dirname, file);
      await fixTableCreation(filePath);
      await fixAlterForeignKeys(filePath);
    }
  } catch (err) {
    console.error(`Error while reading directory : ${err}`)
  }
}

export const fixAlterForeignKeys = async (filePath) => {
  try {
    const data = await fs.readFile(filePath, 'utf8');
    
    const modifiedData = data.replace(/((?!(IF|BEGIN))).*ALTER TABLE `([^`]+)` ADD CONSTRAINT `([^`]+)` FOREIGN KEY \(`([^`]+)`\) REFERENCES `([^`]+)`\(`([^`]+)`\) ON DELETE (.+?) ON UPDATE (.+?);/gi
        , (match, prefix, _, tableName, constraintName, columnName, referencedTable, referencedColumn, onDelete, onUpdate) => {
        const checkConstraintQuery = 
          `
DROP PROCEDURE IF EXISTS CheckConstraint;

DELIMITER //

CREATE PROCEDURE CheckConstraint()
BEGIN
  DECLARE hasForeignKey INT;
  SELECT COUNT(*)
  INTO hasForeignKey
  FROM information_schema.TABLE_CONSTRAINTS
  WHERE TABLE_NAME = '${tableName}'
  AND CONSTRAINT_NAME = '${columnName}'
  AND CONSTRAINT_TYPE = 'FOREIGN KEY';
          
  IF hasForeignKey > 0 THEN
    ALTER TABLE ${tableName}
    ADD CONSTRAINT ${columnName}
    FOREIGN KEY (${columnName})
    REFERENCES ${referencedTable}(${referencedColumn})
    ON DELETE ${onDelete} ON UPDATE ${onUpdate};
  END IF;
END //
          
DELIMITER ;

CALL CheckConstraint();`;

        return `${prefix}${checkConstraintQuery}`;
      }
    );
        
    await fs.writeFile(filePath, modifiedData, 'utf8');

    console.log(`Successfully replaced Alter Foreign Keys in ${filePath}`);
  } catch (err) {
    console.error(`Error while fixing Alter Foreign Keys : ${err}`);
  }
}

const fixTableCreation = async (filePath) => {
  try {
    const data = await fs.readFile(filePath, 'utf8');
    
    const modifiedData = data.replace(/CREATE TABLE(?! IF NOT EXISTS)/g, 'CREATE TABLE IF NOT EXISTS');

    await fs.writeFile(filePath, modifiedData, 'utf8');

    console.log(`Successfully replaced table creation in ${filePath}`);
  } catch (err) {
    console.error(`Error while replacing table creation : ${err}`);
  }
}

/*fixSchemas()
  .then(() => */startMigration()
    .then(() => console.log("[Database Migrator] Successfully migrated !"))
    .catch((err) => console.log("[Database Migrator] Error while migrating :", err))
  // .catch((err) => console.log(`[Schema Fixer] Failed to fix schemas : ${err}`)));
