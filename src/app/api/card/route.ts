import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { sender, receiver, message, theme, images } = body;

    if (!sender || !receiver || !message) {
      return NextResponse.json(
        { error: 'Sender, receiver, and message are required' },
        { status: 400 }
      );
    }

    const newCard = await prisma.card.create({
      data: {
        sender,
        receiver,
        message,
        theme: theme || 'christmas',
        images: JSON.stringify(images || []),
      },
    });

    return NextResponse.json(newCard);
  } catch (error: any) {
    console.error('Card creation error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create card' },
      { status: 500 }
    );
  }
}