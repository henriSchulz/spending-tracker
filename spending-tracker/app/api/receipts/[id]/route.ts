import prisma from '../../../lib/prisma';
import { NextResponse } from 'next/server';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const receipt = await prisma.receipt.findUnique({
      where: { id: params.id },
      include: {
        products: {
          include: {
            category: true,
          },
        },
        category: true,
      },
    });
    if (!receipt) {
      return NextResponse.json({ error: 'Receipt not found' }, { status: 404 });
    }
    return NextResponse.json(receipt);
  } catch (error) {
    return NextResponse.json({ error: 'Error fetching receipt' }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { storeName, date, totalAmount, imageUrl, categoryId } = await request.json();
    const updatedReceipt = await prisma.receipt.update({
      where: { id: params.id },
      data: {
        storeName,
        date,
        totalAmount,
        imageUrl,
        categoryId,
      },
    });
    return NextResponse.json(updatedReceipt);
  } catch (error) {
    return NextResponse.json({ error: 'Error updating receipt' }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.receipt.delete({
      where: { id: params.id },
    });
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    return NextResponse.json({ error: 'Error deleting receipt' }, { status: 500 });
  }
}
