import { neon } from "@neondatabase/serverless";
import "dotenv/config";

// Creates a sql connection using uor DB URL
export const sql = neon(process.env.DATABASE_URL!);
