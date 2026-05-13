import * as SQLite from 'expo-sqlite'

const db = SQLite.openDatabaseSync('bondup.db')

export function initDatabase() {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS plans (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      description TEXT,
      image TEXT,
      latitude REAL,
      longitude REAL
    );
  `)
}

export function createPlan(plan: any) {
  const statement = db.prepareSync(`
    INSERT INTO plans (title, description, image, latitude, longitude)
    VALUES ($title, $description, $image, $latitude, $longitude)
  `)

  statement.executeSync({
    $title: plan.title,
    $description: plan.description,
    $image: plan.image,
    $latitude: plan.latitude,
    $longitude: plan.longitude,
  })

  statement.finalizeSync()
}

export function getPlans() {
  return db.getAllSync(`
    SELECT * FROM plans
    ORDER BY id DESC
  `)
}