"use client";

import Image from "next/image";
import { useDispatch } from "react-redux";
import { removeFromCart } from "@/store/cartSlice";

interface Props {
  item: {
    id: number;
    title: string;
    price: number;
    quantity: number;
    image: string;
  };
}

export default function CartItem({ item }: Props) {
  const dispatch = useDispatch();

  return (
    <div className="flex gap-4 border-b py-4">
      <div className="relative w-24 h-24">
        <Image
          src={item.image}
          alt={item.title}
          fill
          className="object-cover rounded"
        />
      </div>

      <div className="flex-1">
        <h3 className="font-semibold">{item.title}</h3>
        <p className="text-gray-500">${item.price}</p>
        <p className="text-sm">Qty: {item.quantity}</p>

        <button
          onClick={() => dispatch(removeFromCart(item.id))}
          className="text-red-500 text-sm mt-2"
        >
          Remove
        </button>
      </div>

      <div className="font-semibold">${item.price * item.quantity}</div>
    </div>
  );
}
