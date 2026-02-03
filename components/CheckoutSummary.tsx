"use client";

import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store";
import { clearCart } from "@/store/cartSlice";
import { useState } from "react";
import { AlertCircle } from "lucide-react";

interface CheckoutSummaryProps {
  shippingCountry?: string;
}

const TAX_RATE = 0.08; // 8% tax
const SHIPPING_COSTS = {
  US: 10,
  CA: 15,
  GB: 20,
  AU: 25,
};

export default function CheckoutSummary({
  shippingCountry = "US",
}: CheckoutSummaryProps) {
  const cart = useSelector((state: RootState) => state.cart);
  const dispatch = useDispatch();
  const [isProcessing, setIsProcessing] = useState(false);

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shippingCost =
    SHIPPING_COSTS[shippingCountry as keyof typeof SHIPPING_COSTS] || 10;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax + shippingCost;

  const handlePayment = async () => {
    if (cart.length === 0) {
      alert("Your cart is empty");
      return;
    }

    setIsProcessing(true);

    try {
      // 1️⃣ Create order
      const res = await fetch("/services/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: Math.round(total * 100) }),
      });

      const order = await res.json();

      // 2️⃣ Open Razorpay checkout
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: Math.round(total * 100),
        currency: "USD",
        name: "TechStore",
        description: "Order Payment",
        order_id: order.id,
        handler: function (response: any) {
          console.log("Payment Success:", response);
          dispatch(clearCart());
          window.location.href = "/order-success";
        },
        theme: {
          color: "#2563eb",
        },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error("Payment error:", error);
      alert("Failed to process payment. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="border rounded-xl p-6 bg-gray-50 h-fit">
        <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
        <p className="text-gray-600 text-center py-8">Your cart is empty</p>
      </div>
    );
  }

  return (
    <div className="border rounded-xl p-6 bg-white h-fit sticky top-24">
      <h2 className="text-xl font-semibold mb-6">Order Summary</h2>

      {/* Items List */}
      <div className="bg-gray-50 rounded-lg p-4 mb-6 max-h-64 overflow-y-auto">
        {cart.map((item) => (
          <div key={item.id} className="flex justify-between text-sm mb-2 pb-2 border-b last:border-b-0">
            <span className="text-gray-600">
              {item.title} x {item.quantity}
            </span>
            <span className="font-semibold">
              ${(item.price * item.quantity).toFixed(2)}
            </span>
          </div>
        ))}
      </div>

      {/* Pricing Breakdown */}
      <div className="space-y-3 mb-6 pb-6 border-b">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-gray-600">
            Shipping
            <span className="text-xs text-gray-500 ml-1">
              ({shippingCountry})
            </span>
          </span>
          <span>${shippingCost.toFixed(2)}</span>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Tax ({(TAX_RATE * 100).toFixed(0)}%)</span>
          <span>${tax.toFixed(2)}</span>
        </div>
      </div>

      {/* Total */}
      <div className="flex justify-between mb-6 text-lg font-bold">
        <span>Total</span>
        <span className="text-blue-600">${total.toFixed(2)}</span>
      </div>

      {/* Info Message */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-6 flex gap-2 text-sm">
        <AlertCircle size={16} className="text-blue-600 flex-shrink-0 mt-0.5" />
        <p className="text-blue-800">
          You will be redirected to Razorpay for secure payment.
        </p>
      </div>

      <button
        onClick={handlePayment}
        disabled={isProcessing || cart.length === 0}
        className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
      >
        {isProcessing ? "Processing..." : "Pay Now"}
      </button>

      <p className="text-xs text-gray-500 text-center mt-4">
        Secure payment powered by Razorpay
      </p>
    </div>
  );
}
