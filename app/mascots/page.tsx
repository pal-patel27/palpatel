import type { Metadata } from "next";
import { LaptopPenguin, LostPenguin, SkydiverPenguin, SuitPenguin } from "@/components/penguins";

export const metadata: Metadata = { title: "Mascots", robots: { index: false } };

// Mascot gallery (handy for tweaking the SVGs). Not linked from the nav.
export default function Mascots() {
  const items = [
    { name: "CS Penguin", el: <LaptopPenguin className="h-56 w-auto" /> },
    { name: "Business Penguin", el: <SuitPenguin className="h-56 w-auto" /> },
    { name: "Skydiver", el: <SkydiverPenguin className="h-56 w-auto" /> },
    { name: "Lost (404)", el: <LostPenguin className="h-56 w-auto" /> },
  ];
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <h1 className="text-4xl font-bold">Mascots</h1>
      <div className="mt-10 grid grid-cols-2 gap-6 lg:grid-cols-4">
        {items.map((i) => (
          <figure key={i.name} className="flex flex-col items-center rounded-3xl bg-card p-6 shadow-soft">
            {i.el}
            <figcaption className="mt-4 font-display font-semibold">{i.name}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
