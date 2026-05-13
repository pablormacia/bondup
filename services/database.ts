import * as SQLite from 'expo-sqlite'

export type Plan = {
  id: number
  title: string
  description: string
  image: string
  locationText: string
  latitude: number
  longitude: number
}


const db = SQLite.openDatabaseSync('bondup.db')

export function initDatabase() {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS plans (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      description TEXT,
      image TEXT,
      latitude REAL,
      longitude REAL,
      locationText TEXT
    );
  `)
}

export function createPlan(plan: any) {
  const statement = db.prepareSync(`
    INSERT INTO plans (title, description, image,locationText, latitude, longitude)
    VALUES ($title, $description, $image, $locationText, $latitude, $longitude)
  `)

  statement.executeSync({
    $title: plan.title,
    $description: plan.description,
    $image: plan.image,
    $locationText: plan.locationText,
    $latitude: plan.latitude,
    $longitude: plan.longitude,
  })

  statement.finalizeSync()
}


export function deletePlan(id: number) {
  const statement = db.prepareSync(`
    DELETE FROM plans
    WHERE id = $id
  `)

  statement.executeSync({
    $id: id,
  })

  statement.finalizeSync()
}

export function getPlanById(id: number): Plan | null {
  const result = db.getFirstSync(
    `
      SELECT * FROM plans
      WHERE id = ?
    `,
    [id]
  )

  return result as Plan | null
}

export function getPlans(): Plan[] {
  return db.getAllSync(`
    SELECT * FROM plans
    ORDER BY id DESC
  `) as Plan[]
}