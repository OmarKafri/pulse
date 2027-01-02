import { Pool } from "pg";


let conectionString =`postgresql://${process.env.POSTGRES_USER}:${process.env.POSTGRES_PASSWORD}@localhost:${process.env.DB_PORT}/${process.env.POSTGRES_DB}`;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || conectionString,
});

pool.on("error", (error) => {
  console.error("Idle database connection error:", error);
});

export default pool;