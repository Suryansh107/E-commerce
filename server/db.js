import env from "dotenv";
const Pool = require("pg").Pool;
env.config();
const pool = new Pool({
    user: "postgres",
    password: process.env.PG_PASSWORD,
    host: "localhost",
    port: "5433",
    database: "ecommerce"
});

module.exports = pool;