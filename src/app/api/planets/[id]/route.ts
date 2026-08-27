import { NextRequest, NextResponse } from 'next/server';
import { db, schema } from '@/db';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const planetId = parseInt(id);
    
    if (isNaN(planetId)) {
      return NextResponse.json(
        { error: true, message: 'Invalid planet ID' },
        { status: 400 }
      );
    }

    // Get all planets and filter manually since the where clause syntax is unclear
    const results = await db.select()
      .from(schema.planets);
      
    const planet = results.find(p => p.id === planetId);

    if (!planet) {
      return NextResponse.json(
        { error: true, message: 'Planet not found' },
        { status: 404 }
      );
    }
    
    // Transform result to match the expected API format
    const apiResult = {
      id: planet.id,
      name: planet.name,
      population: planet.population,
      diameter: planet.diameter,
      rotation_period: planet.rotationPeriod,
      orbital_period: planet.orbitalPeriod,
      url: `${process.env.API_DOMAIN}/api/planets/${planet.id}`
    };

    return NextResponse.json(apiResult);

  } catch (error) {
    console.error('Error fetching planet:', error);
    return NextResponse.json(
      { error: true, message: 'Internal server error' },
      { status: 500 }
    );
  }
}
