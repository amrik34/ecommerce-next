"use client";

import { useSelector } from "react-redux";
import { RootState } from "@/store";
import { useRouter } from "next/navigation";

export default function CartSummary() {
  const router = useRouter();
  const cart = useSelector((state: RootState) => state.cart);

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <div className="border rounded-xl p-6 h-fit">
      <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

      <div className="flex justify-between mb-2">
        <span>Subtotal</span>
        <span>${subtotal}</span>
      </div>

      <div className="flex justify-between mb-4">
        <span>Shipping</span>
        <span>Free</span>
      </div>
      <button
        onClick={() => router.push("/checkout")}
        className="btn-primary w-full"
      >
        Proceed to Checkout
      </button>
      {/* <button className="btn-primary w-full">Proceed to Checkout</button> */}
    </div>
  );
}
