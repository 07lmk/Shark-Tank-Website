import type { Metadata } from "next";
import { CartView } from "@/components/cart-view";

export const metadata: Metadata = {
  title: "Your cart",
  description: "Review the AutoLaundry Pro configurations you have reserved.",
};

export default function CartPage() {
  return <CartView />;
}
