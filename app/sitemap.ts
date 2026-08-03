import type { MetadataRoute } from "next";

// Сайт живёт на GitHub Pages в подпапке репозитория — адрес с basePath.
// Статический экспорт: маршрут должен быть заявлен статическим явно.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://mrvelikiyai.github.io/portfolio-l1-barbershop/",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
