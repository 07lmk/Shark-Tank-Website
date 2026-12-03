import type { Metadata } from "next";
import { CheckoutView } from "@/components/checkout-view";

export const metadata: Metadata = {
  title: "Reserve your build",
  description: "Reserve your configured AutoLaundry Pro. No payment today.",
};

export default function CheckoutPage() {
  return <CheckoutView />;
}
