import prisma from '../../lib/prisma';
import { NextResponse } from 'next/server';
import { analyzeReceipt } from '../../lib/gemini';
import fs from 'fs/promises';
import path from 'path';
import { GeminiReceipt, GeminiProduct } from '../../lib/types';
import { v4 as uuidv4 } from 'uuid';

async function getOrCreateCategory(name: string) {
  let category = await prisma.category.findUnique({ where: { name } });
  if (!category) {
    category = await prisma.category.create({ data: { name } });
  }
  return category;
}

export async function POST(request: Request) {
  if (!process.env.GEMINI_API_KEY) {
    return NextResponse.json({ error: 'GEMINI_API_KEY is not set' }, { status: 500 });
  }

  try {
    const { image, mimeType } = await request.json();
    if (!image || !mimeType) {
      return NextResponse.json({ error: 'Missing image or mimeType' }, { status: 400 });
    }

    const allowedMimeTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowedMimeTypes.includes(mimeType)) {
      return NextResponse.json({ error: 'Invalid file type' }, { status: 400 });
    }

    const analyzedData: GeminiReceipt = await analyzeReceipt(image, mimeType);

    const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
    await fs.mkdir(uploadsDir, { recursive: true });

    const imageName = `${uuidv4()}.${mimeType.split('/')[1]}`;
    const imagePath = path.join(uploadsDir, imageName);
    await fs.writeFile(imagePath, Buffer.from(image, 'base64'));
    const imageUrl = `/uploads/${imageName}`;

    const receiptCategory = await getOrCreateCategory(analyzedData.category);

    const newReceipt = await prisma.receipt.create({
      data: {
        storeName: analyzedData.storeName,
        date: new Date(analyzedData.date),
        totalAmount: analyzedData.totalAmount,
        imageUrl: imageUrl,
        categoryId: receiptCategory.id,
        products: {
          create: await Promise.all(
            analyzedData.products.map(async (product: GeminiProduct) => {
              const productCategory = await getOrCreateCategory(product.category);
              return {
                name: product.name,
                price: product.price,
                categoryId: productCategory.id,
              };
            })
          ),
        },
      },
      include: {
        products: true,
        category: true,
      },
    });

    return NextResponse.json(newReceipt, { status: 201 });
  } catch (error) {
    console.error('Error creating receipt:', error);
    return NextResponse.json({ error: 'Error creating receipt' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const receipts = await prisma.receipt.findMany({
      include: {
        products: true,
        category: true,
      },
    });
    return NextResponse.json(receipts);
  } catch (error) {
    return NextResponse.json({ error: 'Error fetching receipts' }, { status: 500 });
  }
}
