export default function manifest() {
  return {
    name: "Al Markazul Athari Quiz Admin",
    short_name: "Quiz Admin",
    description: "Admin dashboard for the Al Markazul Athari quiz.",
    start_url: "/admin",
    display: "standalone",
    background_color: "#f4f6f3",
    theme_color: "#397fcf",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-maskable-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
