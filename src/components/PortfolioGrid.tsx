"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { PortfolioCategory, siteConfig } from "@/config/site.config";

export function PortfolioGrid() {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>("Toate");

  const items = useMemo(() => {
    if (activeCategory === "Toate") {
      return siteConfig.portfolioProjects;
    }
    return siteConfig.portfolioProjects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-3">
        {siteConfig.portfolioCategories.map((category) => {
          const isActive = category === activeCategory;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={
                isActive
                  ? "rounded-full bg-brand-900 px-4 py-2 text-sm font-semibold text-white"
                  : "rounded-full border border-brand-200 bg-white px-4 py-2 text-sm font-semibold text-brand-700"
              }
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {items.map((project) => (
          <article key={project.id} className="card p-0">
            <Image
              src={project.image}
              alt={project.title}
              width={560}
              height={360}
              className="h-52 w-full rounded-t-2xl object-cover"
              loading="lazy"
            />
            <div className="space-y-4 p-6">
              <span className="badge">{project.category}</span>
              <h3 className="text-lg font-semibold text-brand-900">{project.title}</h3>
              <ul className="space-y-2 text-sm text-brand-700">
                {project.bullets.map((point) => (
                  <li key={point}>- {point}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
