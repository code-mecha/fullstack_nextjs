import { NextRequest, NextResponse } from 'next/server';
import { db, schema } from '@/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    
    const pageLimit = 10;
    const offset = (page - 1) * pageLimit;
    let next = false;

    // Get total count of planets
    const planetsCount = await db.select().from(schema.planets);
    
    // Get paginated results
    const results = await db.select()
      .from(schema.planets)
      .limit(pageLimit)
      .offset(offset);

    // Check if there's a next page
    if ((offset + pageLimit) <= planetsCount.length) {
      next = true;
    }

    // Transform results to match the expected API format
    const apiResults = results.map((element) => {
      const planet: Record<string, unknown> = {};
      planet.id = element.id;
      planet.name = element.name;
      planet.population = element.population;
      planet.diameter = element.diameter;
      planet.rotation_period = element.rotationPeriod;
      planet.orbital_period = element.orbitalPeriod;
      planet.url = `${process.env.API_DOMAIN}/api/planets/${element.id}`;
      
      return planet;
    });

    return NextResponse.json({
      error: false,
      next: next,
      count: planetsCount.length,
      results: apiResults
    });

  } catch (error) {
    console.error('Error fetching planets:', error);
    return NextResponse.json(
      { error: true, message: 'Internal server error' },
      { status: 500 }
    );
  }
}
