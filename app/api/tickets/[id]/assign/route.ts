import { NextRequest, NextResponse } from 'next/server';

const API_BASE_URL = 'https://ticket-api-server-421581751516.us-central1.run.app/api';

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const response = await fetch(`${API_BASE_URL}/tickets/${id}/assign`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error assigning ticket:', error);
    return NextResponse.json({ error: 'Failed to assign ticket' }, { status: 500 });
  }
}
