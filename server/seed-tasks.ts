
import { Client } from 'pg';

async function seedTasks() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("DATABASE_URL environment variable is not set");
  }

  const client = new Client({ connectionString: databaseUrl });

  try {
    await client.connect();
    
    // Create tasks table if it doesn't exist
    await client.query(`
      CREATE TABLE IF NOT EXISTS tasks (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        description TEXT NOT NULL,
        priority TEXT NOT NULL,
        size TEXT NOT NULL,
        status TEXT NOT NULL
      );
    `);

    // Clear existing tasks
    await client.query('DELETE FROM tasks');

    // Insert the 7 test tasks from the frontend
    const testTasks = [
      {
        name: "Finalise yearly strategy slides",
        description: "",
        priority: "1",
        size: "M",
        status: "Open"
      },
      {
        name: "Write a PRD for Smart selection feature",
        description: "",
        priority: "2",
        size: "L",
        status: "Open"
      },
      {
        name: "Read and comment Kate's PRD on analytics dashboard",
        description: "",
        priority: "1",
        size: "S",
        status: "Open"
      },
      {
        name: "Prepare speaking notes for the monday's internal conference",
        description: "",
        priority: "3",
        size: "M",
        status: "Open"
      },
      {
        name: "Prepare sprint planning",
        description: "",
        priority: "2",
        size: "L",
        status: "Open"
      },
      {
        name: "Set up the A/B experiment for new map widget",
        description: "",
        priority: "1",
        size: "M",
        status: "Open"
      },
      {
        name: "Clean up notes after the AI training",
        description: "",
        priority: "3",
        size: "S",
        status: "Open"
      }
    ];

    for (const task of testTasks) {
      await client.query(
        'INSERT INTO tasks (name, description, priority, size, status) VALUES ($1, $2, $3, $4, $5)',
        [task.name, task.description, task.priority, task.size, task.status]
      );
    }

    console.log(`Successfully seeded ${testTasks.length} tasks`);
  } catch (error) {
    console.error('Error seeding tasks:', error);
  } finally {
    await client.end();
  }
}

seedTasks();
