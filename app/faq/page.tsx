import type { Metadata } from "next";
import FaqContent from "@/components/FaqContent";

export const metadata: Metadata = {
  title: "Help & Policies",
  description:
    "WorldPlate frequently asked questions, delivery information, privacy notes and terms for the demo storefront.",
};

export default function FaqPage() {
  return <FaqContent />;
}
