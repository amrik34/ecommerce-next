"use client";

import Link from "next/link";
import { CheckCircle } from "lucide-react";

export default function OrderSuccessPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center border rounded-2xl p-8 shadow-sm">
        <CheckCircle className="mx-auto text-green-500 w-16 h-16 mb-4" />

        <h1 className="text-2xl font-bold mb-2">Payment Successful 🎉</h1>

        <p className="text-gray-600 mb-6">
          Thank you for your order. Your payment has been processed
          successfully.
        </p>

        <Link href="/" className="btn-primary inline-block w-full">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
