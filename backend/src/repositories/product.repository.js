import pkg from "pg";
const { Pool } = pkg;

// Configure the Postgres pool
const pool = new Pool({
  user: "mango_user",
  host: "localhost",
  database: "mango_db",
  password: "mango_pass",
  port: 5436, // matches host port in docker-compose
});

// Test connection once on startup
pool.connect()
  .then(() => console.log("Connected to Postgres successfully"))
  .catch(err => console.error("Postgres connection error:", err));

class ProductRepository {
  static async getAllProducts() {
    try {
      const result = await pool.query("SELECT * FROM products");
      return result.rows;
    } catch (err) {
      console.error("Error fetching products:", err);
      throw err;
    }
  }

  static async getProductById(id) {
    try {
      const result = await pool.query("SELECT * FROM products WHERE id = $1", [id]);
      return result.rows[0];
    } catch (err) {
      console.error(`Error fetching product with id ${id}:`, err);
      throw err;
    }
  }
}

export default ProductRepository;
