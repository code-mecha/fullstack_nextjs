"use client";

import { useState, useEffect } from "react";
import { FeatureCard } from "../components/FeatureCard";
import { useCounterStore } from "../stores/counter";
import apiService, { API_URL, type Person, type Planet } from "../services/api.service";

export default function Welcome() {
  const counter = useCounterStore();
  const [people, setPeople] = useState<Person[]>([]);
  const [planets, setPlanets] = useState<Planet[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        const [peopleData, planetsData] = await Promise.all([
          apiService.getPeople(),
          apiService.getPlanets()
        ]);

        // Create map of planet URLs to names
        const planetMap: Record<string, string> = {};
        for (const planet of planetsData) {
          planetMap[`${API_URL}/planets/${planet.id}`] = planet.name;
        }

        // Fetch additional planet data for people's homeworlds not in initial planets list
        for (const person of peopleData) {
          if (!planetMap[person.homeworld]) {
            const planetId = person.homeworld.split('/').pop();
            if (planetId) {
              const planet = await apiService.getPlanet(parseInt(planetId));
              planetMap[person.homeworld] = planet.name;
            }
          }
        }

        setPeople(peopleData.map(person => ({
          ...person,
          homeworldName: planetMap[person.homeworld] || 'Unknown'
        })));
        setPlanets(planetsData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-4xl font-bold mb-6">Welcome to the Home</h1>
      <p className="text-lg mb-6">This is a responsive template app with dark/light theme support built with Tailwind CSS, React Context state management and React Router.</p>
      
      <div className="mb-6">
        <button 
          onClick={counter.increment}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 cursor-pointer"
        >
          Increment
        </button>
        <p className="mt-2">Count: {counter.count}</p>
      </div>

      {isLoading && (
        <div className="text-center py-8">
          <p>Loading data...</p>
        </div>
      )}

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
          Error loading data: {error}
        </div>
      )}

      {!isLoading && !error && (
        <>
          <h2 className="text-2xl font-bold mb-4">People</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {people.map(person => (
              <FeatureCard 
                key={person.id}
                title={person.name}
                content={`From ${person.homeworldName}`}
              />
            ))}
          </div>

          <h2 className="text-2xl font-bold mb-4">Planets</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {planets.map(planet => (
              <FeatureCard 
                key={planet.id}
                title={planet.name}
                content={`Population: ${planet.population}`}
              />
            ))}
          </div>
        </>
      )}
    </main>
  );
}
