import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const range = searchParams.get('range') || '3 Days';
    
   
    // For now, we'll use static data
    const statsData = await import('../../../../public/mock-data/stats.json');
    
    const responseData = {
      aum: statsData.aum,
      sip: statsData.sip,
      transactions: statsData.transactions,
      currentRange: range,
      rangeData: statsData.timeRanges[range as keyof typeof statsData.timeRanges]
    };
    
    return NextResponse.json(responseData);
  } catch (error) {
    console.error('Error fetching stats:', error);
    return NextResponse.json(
      { error: 'Failed to fetch stats data' },
      { status: 500 }
    );
  }
}