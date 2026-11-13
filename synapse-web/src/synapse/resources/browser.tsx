"use client";

import { FolderOpen } from "lucide-react";
import { useState } from "react";
import { Card } from "@/stc-ui/card";
import { CardGrid } from "@/stc-ui/card-grid";
import { FilterChips } from "@/stc-ui/filter-chips";
import { ResourceCard } from "@/stc-ui/resource-card";
import { formatPlainDate } from "@/lib/format";
import { resourceCategories, type ResourceCategoryId, type ResourceItem } from "../content/resources";

type Filter = "all" | ResourceCategoryId;

/**
 * The category filter plus the grid of document cards. Filtering happens in the browser, instantly.
 * `fileSize` is worked out on the server (sections.tsx), because the browser cannot read the files.
 */
export function ResourceBrowser({ items }: { items: (ResourceItem & { fileSize?: string })[] }) {
  const [filter, setFilter] = useState<Filter>("all");

  const options: { value: Filter; label: string; count: number }[] = [
    { value: "all", label: "All", count: items.length },
    // A category appears once it has at least one document, so nobody clicks into an empty list.
    ...resourceCategories
      .map((category) => ({
        value: category.id as Filter,
        label: category.label,
        count: items.filter((item) => item.category === category.id).length,
      }))
      .filter((option) => option.count > 0),
  ];

  const shown = filter === "all" ? items : items.filter((item) => item.category === filter);
  const label = resourceCategories.find((category) => category.id === filter)?.label;

  return (
    <div className="grid gap-8">
      <FilterChips label="Filter by category" options={options} value={filter} onChange={setFilter} />

      {/* Announced to screen readers whenever the filter changes. */}
      <p role="status" className="text-center text-sm text-on-dark-muted">
        Showing {shown.length} of {items.length} {items.length === 1 ? "resource" : "resources"}
        {label ? ` in ${label}` : ""}
      </p>

      {shown.length > 0 ? (
        <CardGrid>
          {shown.map((item) => (
            <li key={item.downloadHref}>
              <ResourceCard
                title={item.title}
                fileName={item.fileName}
                fileSize={item.fileSize}
                categoryLabel={resourceCategories.find((category) => category.id === item.category)?.label ?? item.category}
                dateLabel={formatPlainDate(item.date)}
                viewHref={item.viewHref}
                downloadHref={item.downloadHref}
                leaderboardHref={item.leaderboardHref}
                sample={item.sample}
              />
            </li>
          ))}
        </CardGrid>
      ) : (
        <Card interactive={false} className="mx-auto flex max-w-xl items-center justify-center gap-3 text-center text-muted">
          <FolderOpen aria-hidden className="size-5 flex-none text-brand" />
          Nothing in {label ?? "this category"} yet. Check back soon, or pick another category.
        </Card>
      )}
    </div>
  );
}
