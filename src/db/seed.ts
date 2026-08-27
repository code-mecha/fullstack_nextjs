import { drizzle } from 'drizzle-orm/mysql2'; 
import { planets, people } from './schema';
import 'dotenv/config';

export async function autoMigrateAndSeed() {
  try {
    const db = drizzle(process.env.DATABASE_URL!);

    // Seed planets if table is empty
    const planetCount = await db.select().from(planets);
    if (planetCount.length === 0) {
      const planetData = [
        {
          id: 1,
          name: "Tatooine",
          population: 200000,
          diameter: 10465,
          rotationPeriod: 23,
          orbitalPeriod: 304,
        },
        {
          id: 2,
          name: "Alderaan",
          population: 2000000000,
          diameter: 12500,
          rotationPeriod: 24,
          orbitalPeriod: 364,
        },
        {
          id: 3,
          name: "Kashyyyk",
          population: 45000000,
          diameter: 12765,
          rotationPeriod: 26,
          orbitalPeriod: 381,
        },
        {
          id: 4,
          name: "Coruscant",
          population: 1000000000000,
          diameter: 12240,
          rotationPeriod: 24,
          orbitalPeriod: 368,
        },
        {
          id: 5,
          name: "Naboo",
          population: 4500000000,
          diameter: 12120,
          rotationPeriod: 26,
          orbitalPeriod: 312,
        },
      ];
      
      await db.insert(planets).values(planetData);
      console.log('Planets seeded successfully');
    } else {
      console.log('Planets table already has data, skipping seed');
    }

    // Seed people if table is empty
    const peopleCount = await db.select().from(people);
    if (peopleCount.length === 0) {
      const peopleData = [
        {
          id: 1,
          name: "Luke Skywalker",
          gender: "male",
          height: 172,
          mass: 77.0,
          hairColor: "blond",
          planetId: 1,
          url: "https://swapi.dev/api/people/1/",
        },
        {
          id: 2,
          name: "Leia Organa",
          gender: "female",
          height: 150,
          mass: 49.0,
          hairColor: "brown",
          planetId: 2,
          url: "https://swapi.dev/api/people/2/",
        },
        {
          id: 3,
          name: "Han Solo",
          gender: "male",
          height: 180,
          mass: 80.0,
          hairColor: "brown",
          planetId: 1,
          url: "https://swapi.dev/api/people/3/",
        },
        {
          id: 4,
          name: "Chewbacca",
          gender: "male",
          height: 228,
          mass: 112.0,
          hairColor: "brown",
          planetId: 3,
          url: "https://swapi.dev/api/people/4/",
        },
        {
          id: 5,
          name: "Anakin Skywalker",
          gender: "male",
          height: 188,
          mass: 84.0,
          hairColor: "blond",
          planetId: 1,
          url: "https://swapi.dev/api/people/5/",
        },
        {
          id: 6,
          name: "Padmé Amidala",
          gender: "female",
          height: 165,
          mass: 45.0,
          hairColor: "brown",
          planetId: 5,
          url: "https://swapi.dev/api/people/6/",
        },
        {
          id: 7,
          name: "Mace Windu",
          gender: "male",
          height: 188,
          mass: 84.0,
          hairColor: "none",
          planetId: 4,
          url: "https://swapi.dev/api/people/7/",
        },
      ];
      
      await db.insert(people).values(peopleData);
      console.log('People seeded successfully');
    } else {
      console.log('People table already has data, skipping seed');
    }
  } catch (error) {
    console.error('Error seeding database:', error);
    throw error;
  }
}

// Run the seed function if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  autoMigrateAndSeed()
    .then(() => {
      console.log('Seed completed successfully');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Seed failed:', error);
      process.exit(1);
    });
}
