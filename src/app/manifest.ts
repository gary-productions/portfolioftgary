import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Om Pawar Digital Studio",
    short_name: "Om Pawar",
    description: "Full-Stack Software Engineer & Digital Architect. CODE. LIFT. DOMINATE.",
    start_url: "/",
    display: "standalone",
    background_color: "#080808",
    theme_color: "#080808",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
