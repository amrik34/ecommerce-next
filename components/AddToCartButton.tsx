"use client";

import { useDispatch } from "react-redux";
import { addToCart } from "@/store/cartSlice";
import { useState } from "react";
import QuantitySelector from "./QuantitySelector";

interface Props {
  product: {
    id: number;
    title: string;
    price: number;
    quantity: number;
    image: string;
  };
}

export default function AddToCartButton({ product }: Props) {
  const dispatch = useDispatch();
  const [qty, setQty] = useState(1);

  return (
    <>
      <div className="mb-4">
        <QuantitySelector onChange={setQty} />
      </div>

      <button
        onClick={() =>
          dispatch(
            addToCart({
              ...product,
              quantity: qty,
            }),
          )
        }
        className="btn-primary w-full"
      >
        Add to Cart
      </button>
    </>
  );
}
