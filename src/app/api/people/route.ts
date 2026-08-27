import { NextRequest, NextResponse } from 'next/server';
import { db, schema } from '@/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    
    const pageLimit = 10;
    const offset = (page - 1) * pageLimit;
    let next = false;
    
    // Get total count of people
    const peopleCount = await db.select().from(schema.people);
    
    // Get paginated results
    const results = await db.select()
      .from(schema.people)
      .limit(pageLimit)
      .offset(offset);

    // Check if there's a next page
    if ((offset + pageLimit) <= peopleCount.length) {
      next = true;
    }

    // Transform results to match the expected API format
    const apiResults = results.map((element) => {
      const person: Record<string, unknown> = {};
      person.id = element.id;
      person.name = element.name;
      person.gender = element.gender;
      person.height = element.height;
      person.mass = element.mass;
      person.hair_color = element.hairColor;
      person.homeworld = `${process.env.API_DOMAIN}/api/planets/${element.planetId}`;
      person.url = element.url?.replace("https://swapi.dev/api", process.env.API_DOMAIN + "/api");
      
      return person;
    });

    return NextResponse.json({
      error: false,
      next: next,
      count: peopleCount.length,
      results: apiResults
    });

  } catch (error) {
    console.error('Error fetching people:', error);
    return NextResponse.json(
      { error: true, message: 'Internal server error' },
      { status: 500 }
    );
  }
}
