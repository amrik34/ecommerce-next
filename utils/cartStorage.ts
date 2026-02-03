export const loadCart = () => {
  if (typeof window === "undefined") return [];

  try {
    const stored = localStorage.getItem("cart");
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

export const saveCart = (cart: any) => {
  try {
    localStorage.setItem("cart", JSON.stringify(cart));
  } catch {}
};
