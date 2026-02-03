"use client";

import {useSelector} from "react-redux";
import {RootState} from "@/store";
import Link from "next/link";
import {useState} from "react";
import {useRouter} from "next/navigation";
import {Search} from "lucide-react";

export default function Header() {
  const cart = useSelector((state: RootState) => state.cart);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  // total quantity (not just items count)
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="text-xl font-bold whitespace-nowrap">
          TechStore
        </Link>

        {/* Search */}
        <form
          onSubmit={handleSearch}
          className="hidden md:flex flex-1 max-w-md">
          <div className="flex w-full">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 border border-gray-300 rounded-l-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded-r-md hover:bg-blue-700">
              <Search size={18} />
            </button>
          </div>
        </form>

        {/* Cart */}
        <Link href="/cart" className="relative">
          🛒
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
              {cartCount}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
