import { readFile } from "node:fs/promises";
import { neon } from "@neondatabase/serverless";

if (!process.env.DATABASE_URL) {
  console.error("Set DATABASE_URL before running the migration.");
  process.exitCode = 1;
} else {
  try {
    const sql = neon(process.env.DATABASE_URL);
    const migration = await readFile(new URL("../db/001_program_interests.sql", import.meta.url), "utf8");
    await sql.query(migration);
    console.log("Migration complete: program_interests is ready.");
  } catch {
    console.error("Migration failed. Check the Neon connection and role permissions.");
    process.exitCode = 1;
  }
}
