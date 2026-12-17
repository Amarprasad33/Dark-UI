import type { Metadata } from "next";
import { ComponentsGallery } from "@/components/gallery/components-gallery";

export const metadata: Metadata = {
  title: "Components · Dark UI",
  description:
    "Animated React components for dark interfaces, previewed live. Built with Tailwind CSS and Motion.",
};

export default function ComponentsPage() {
  return <ComponentsGallery />;
}
