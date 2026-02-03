"use client";

import { Provider, useSelector } from "react-redux";
import { store } from "./index";
import { saveCart } from "@/utils/cartStorage";
import { RootState } from ".";

function CartPersistence({ children }: { children: React.ReactNode }) {
  const cart = useSelector((state: RootState) => state.cart);

  // save on every change
  saveCart(cart);

  return <>{children}</>;
}

export default function ReduxProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Provider store={store}>
      <CartPersistence>{children}</CartPersistence>
    </Provider>
  );
}
