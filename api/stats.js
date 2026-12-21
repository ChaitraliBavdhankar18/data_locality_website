
import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 1,
  idleTimeoutMillis: 10000,
  connectionTimeoutMillis: 10000
});

let setupPromise;

async function setupDatabase() {
  if (!setupPromise) {
    setupPromise = (async () => {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS site_stats (
          id INTEGER PRIMARY KEY,
          visitors BIGINT NOT NULL DEFAULT 0,
          likes BIGINT NOT NULL DEFAULT 0,
          shares BIGINT NOT NULL DEFAULT 0
        )
      `);

      await pool.query(`
        INSERT INTO site_stats (id)
        VALUES (1)
        ON CONFLICT (id) DO NOTHING
      `);

      await pool.query(`
        CREATE TABLE IF NOT EXISTS site_ratings (
          id BIGSERIAL PRIMARY KEY,
          rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
          created_at TIMESTAMPTZ DEFAULT NOW()
        )
      `);
    })().catch((error) => {
      setupPromise = null;
      throw error;
    });
  }

  await setupPromise;
}

export default async function handler(req, res) {
  try {
    if (!process.env.DATABASE_URL) {
      return res.status(500).json({
        error: "Database connection is not configured."
      });
    }

    await setupDatabase();

    if (req.method === "GET") {
      const result = await pool.query(`
        SELECT
          visitors,
          likes,
          shares,
          (SELECT COUNT(*) FROM site_ratings) AS total_ratings,
          (SELECT ROUND(AVG(rating)::numeric, 1)
           FROM site_ratings) AS average_rating
        FROM site_stats
        WHERE id = 1
      `);

      const row = result.rows[0];

      return res.status(200).json({
        visitors: Number(row.visitors),
        likes: Number(row.likes),
        shares: Number(row.shares),
        totalRatings: Number(row.total_ratings),
        averageRating: row.average_rating === null
          ? "—"
          : Number(row.average_rating).toFixed(1)
      });
    }

    if (req.method === "POST") {
      const body = typeof req.body === "string"
        ? JSON.parse(req.body)
        : req.body;

      const { action, rating } = body || {};

      if (["visitor", "like", "share"].includes(action)) {
        const column = {
          visitor: "visitors",
          like: "likes",
          share: "shares"
        }[action];

        await pool.query(
  `UPDATE site_stats SET ${column} = ${column} + 1 WHERE id = 1`
);

        return res.status(200).json({ success: true });
      }

      if (action === "rating") {
        const value = Number(rating);

        if (!Number.isInteger(value) || value < 1 || value > 5) {
          return res.status(400).json({
            error: "Rating must be between 1 and 5."
          });
        }

        await pool.query(
          "INSERT INTO site_ratings (rating) VALUES ($1)",
          [value]
        );

        return res.status(200).json({ success: true });
      }

      return res.status(400).json({
        error: "Invalid statistics action."
      });
    }

    res.setHeader("Allow", ["GET", "POST"]);
    return res.status(405).json({ error: "Method not allowed." });

  } catch (error) {
    console.error("Statistics API error:", error);

    return res.status(500).json({
      error: "Could not process statistics."
    });
  }
}
