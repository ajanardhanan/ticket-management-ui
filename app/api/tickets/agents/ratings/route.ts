import { NextResponse } from 'next/server';

const API_BASE_URL = 'https://ticket-api-server-421581751516.us-central1.run.app/api';

export async function GET() {
  try {
    const response = await fetch(`${API_BASE_URL}/tickets/agents/ratings`);
    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching agent ratings:', error);
    return NextResponse.json({ error: 'Failed to fetch agent ratings' }, { status: 500 });
  }
}
