import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const payload = await request.json();

  console.log('Mock contact submission:', payload);

  return NextResponse.json(
    {
      success: true,
      message: 'Mock submission received. Connect this route to Supabase or an email service later.'
    },
    { status: 200 }
  );
}
