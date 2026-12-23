import Image from "next/image";

// The 1088 × 1500 source includes white paper above and below the photograph.
// Frame the original photo (y = 228–1040) around its center, at 42.3% of the page.
export function DockPhoto({ sizes, priority = false }: { sizes: string; priority?: boolean }) {
  return (
    <Image
      src="/field/mozarts-dock.jpg" alt="Boat and paddleboard rentals at the dock on Lake Austin"
      width={1088} height={1500} sizes={sizes} priority={priority}
      style={{
        position: "absolute", top: "50%", left: "50%", width: "102%", height: "190%", maxWidth: "none",
        objectFit: "cover", objectPosition: "50% 42.3%", transform: "translate(-50%, -42.3%)",
      }}
    />
  );
}
