import type { MetadataRoute } from "next";

// Статический экспорт: маршрут должен быть заявлен статическим явно.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://mrvelikiyai.github.io/portfolio-l1-barbershop/sitemap.xml",
  };
}
