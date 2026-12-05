import type { Metadata } from "next";
import { OrderClient } from "@/components/order/OrderClient";

export const metadata: Metadata = {
  title: "Order — Build Your Break",
  description: "Build your Highway Nest order and send it on WhatsApp. Dine-in or drive-through, open 24 hours.",
  alternates: { canonical: "/order" },
  openGraph: { url: "/order", title: "Order from Highway Nest" },
};

export default function OrderPage() {
  return <OrderClient />;
}
