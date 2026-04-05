import { NextResponse } from 'next/server';

const API_BASE_URL = 'https://ticket-api-server-421581751516.us-central1.run.app/api';

// This endpoint helps clean up bad data by attempting to fetch and identify problematic documents
export async function POST() {
  try {
    // For now, just return instructions since we need backend support for cleanup
    return NextResponse.json({
      message: 'Cleanup endpoint - backend needs to implement delete all agents functionality',
      suggestion: 'Use Firestore console to manually delete agents collection'
    });
  } catch (error) {
    console.error('Cleanup error:', error);
    return NextResponse.json({ error: 'Cleanup failed' }, { status: 500 });
  }
}
