"use client";

import { useState } from "react";

export default function QuantitySelector({
  onChange,
}: {
  onChange: (qty: number) => void;
}) {
  const [qty, setQty] = useState(1);

  const updateQty = (value: number) => {
    if (value < 1) return;
    setQty(value);
    onChange(value);
  };

  return (
    <div className="flex items-center gap-4">
      <button
        onClick={() => updateQty(qty - 1)}
        className="border px-3 py-1 rounded"
      >
        -
      </button>

      <span className="font-semibold">{qty}</span>

      <button
        onClick={() => updateQty(qty + 1)}
        className="border px-3 py-1 rounded"
      >
        +
      </button>
    </div>
  );
}
