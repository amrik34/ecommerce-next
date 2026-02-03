"use client";

import CheckoutForm from "@/components/CheckoutForm";
import CheckoutSummary from "@/components/CheckoutSummary";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import { useState } from "react";
import Link from "next/link";

export default function CheckoutPage() {
  const cart = useSelector((state: RootState) => state.cart);
  const [shippingCountry, setShippingCountry] = useState("US");
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleFormSubmit = (formData: any) => {
    setShippingCountry(formData.country);
    setFormSubmitted(true);
    console.log("Shipping Form Data:", formData);
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h2 className="text-2xl font-semibold mb-4">Your cart is empty</h2>
        <p className="text-gray-600 mb-8">Add some products before checking out.</p>
        <Link href="/products" className="text-blue-600 hover:underline">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <CheckoutForm onSubmit={handleFormSubmit} />
        </div>

        <CheckoutSummary shippingCountry={shippingCountry} />
      </div>
    </div>
  );
}
