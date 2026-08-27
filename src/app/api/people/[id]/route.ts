import { NextRequest, NextResponse } from 'next/server';
import { db, schema } from '@/db';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const personId = parseInt(id);
    
    if (isNaN(personId)) {
      return NextResponse.json(
        { error: true, message: 'Invalid person ID' },
        { status: 400 }
      );
    }
    
    // Get all people and filter manually since the where clause syntax is unclear
    const results = await db.select()
      .from(schema.people);
      
    const person = results.find(p => p.id === personId);

    if (!person) {
      return NextResponse.json(
        { error: true, message: 'Person not found' },
        { status: 404 }
      );
    }
    
    // Transform result to match the expected API format
    const apiResult = {
      id: person.id,
      name: person.name,
      gender: person.gender,
      height: person.height,
      mass: person.mass,
      hair_color: person.hairColor,
      homeworld: process.env.API_DOMAIN + "/api/planets/" + person.planetId,
      url: `${process.env.API_DOMAIN}/api/planets/${person.id}`
    };

    return NextResponse.json(apiResult);

  } catch (error) {
    console.error('Error fetching person:', error);
    return NextResponse.json(
      { error: true, message: 'Internal server error' },
      { status: 500 }
    );
  }
}
