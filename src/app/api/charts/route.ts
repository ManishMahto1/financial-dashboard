import { NextResponse } from 'next/server';

export async function GET() {
  try {
   
    // For now, we'll use static data
    const chartsData = await import('../../../../public/mock-data/charts.json');
    
    return NextResponse.json(chartsData);
  } catch (error) {
    console.error('Error fetching charts:', error);
    return NextResponse.json(
      { error: 'Failed to fetch charts data' },
      { status: 500 }
    );
  }
}