
"use client";

import { BookmarkCard } from "./bookmark-card";
import type { Bookmark } from "@/types";
import { Frown } from "lucide-react";

type BookmarkListProps = {
  bookmarks: Bookmark[];
  onBookmarkDeleted: () => void;
  draggedBookmark: Bookmark | null;
  onDragStart: (bookmark: Bookmark) => void;
  onDragEnd: () => void;
  onDrop: (targetBookmark: Bookmark) => void;
  isFiltered: boolean;
};

export function BookmarkList({ 
  bookmarks, 
  onBookmarkDeleted,
  draggedBookmark,
  onDragStart,
  onDragEnd,
  onDrop,
  isFiltered,
}: BookmarkListProps) {
  if (bookmarks.length === 0 && !isFiltered) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed bg-card p-12 text-center">
        <Frown className="mx-auto h-12 w-12 text-muted-foreground" />
        <h3 className="mt-4 text-xl font-semibold">No links yet</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Click "Add Link" to save your first bookmark.
        </p>
      </div>
    );
  }
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {bookmarks.map((bookmark) => (
        <BookmarkCard 
          key={bookmark.id} 
          bookmark={bookmark} 
          onBookmarkDeleted={onBookmarkDeleted} 
          draggedBookmark={draggedBookmark}
          onDragStart={onDragStart}
          onDragEnd={onDragEnd}
          onDrop={onDrop}
          isDraggable={!isFiltered}
        />
      ))}
    </div>
  );
}
