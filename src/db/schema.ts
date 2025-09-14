import { mysqlTable, int, text, float, bigint, timestamp, index, foreignKey } from 'drizzle-orm/mysql-core';

export const planets = mysqlTable('planet', {
  id: int('id').primaryKey(),
  name: text('name'),
  population: bigint('population', { mode: 'number' }),
  diameter: int('diameter'),
  rotationPeriod: int('rotation_period'),
  orbitalPeriod: int('orbital_period'),
  createdDate: timestamp('created_date').defaultNow(),
});

export const people = mysqlTable('people', {
  id: int('id').primaryKey(),
  name: text('name'),
  gender: text('gender'),
  height: int('height'),
  mass: float('mass'),
  hairColor: text('hair_color'),
  planetId: int('planet_id'),
  url: text('url'),
  createdDate: timestamp('created_date').defaultNow(),
}, (table) => [
  index('planet_id').on(table.planetId),
  foreignKey({
    columns: [table.planetId],
    foreignColumns: [planets.id],
    name: 'people_ibfk_1'
  }),
]);
