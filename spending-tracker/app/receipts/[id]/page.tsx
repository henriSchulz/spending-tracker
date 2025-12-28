"use client";

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export default function ReceiptPage({ params }: { params: { id: string } }) {
  const [receipt, setReceipt] = useState(null);

  useEffect(() => {
    if (params.id) {
      const fetchReceipt = async () => {
        const res = await fetch(`/api/receipts/${params.id}`);
        const data = await res.json();
        setReceipt(data);
      };

      fetchReceipt();
    }
  }, [params.id]);

  if (!receipt) {
    return <div>Loading...</div>;
  }

  return (
    <main className="container mx-auto p-4">
      <Card>
        <CardHeader>
          <CardTitle>Receipt Details</CardTitle>
        </CardHeader>
        <CardContent>
          <p><strong>Store:</strong> {receipt.storeName}</p>
          <p><strong>Date:</strong> {new Date(receipt.date).toLocaleDateString()}</p>
          <p><strong>Total:</strong> ${receipt.totalAmount.toFixed(2)}</p>
          <p><strong>Category:</strong> {receipt.category.name}</p>
        </CardContent>
      </Card>

      <Card className="mt-4">
        <CardHeader>
          <CardTitle>Products</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="text-right">Price</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {receipt.products.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>{product.name}</TableCell>
                  <TableCell>{product.category.name}</TableCell>
                  <TableCell className="text-right">${product.price.toFixed(2)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </main>
  );
}
