"use client";

import { Badge } from "@/components/ui/badge";

type TagFilterProps = {
  tags: string[];
  activeTag: string | null;
  onTagClick: (tag: string | null) => void;
};

export function TagFilter({ tags, activeTag, onTagClick }: TagFilterProps) {
  if (tags.length === 0) return null;
  
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm font-medium text-muted-foreground">Filter by tag:</span>
      <Badge
        variant={!activeTag ? "default" : "secondary"}
        onClick={() => onTagClick(null)}
        className="cursor-pointer"
      >
        All
      </Badge>
      {tags.map((tag) => (
        <Badge
          key={tag}
          variant={activeTag === tag ? "default" : "secondary"}
          onClick={() => onTagClick(tag)}
          className="cursor-pointer"
        >
          {tag}
        </Badge>
      ))}
    </div>
  );
}
