
"use client";

import { useState, useEffect, useMemo } from "react";
import { BookmarkList } from "@/components/bookmark-list";
import { AddBookmarkDialog } from "@/components/add-bookmark-dialog";
import { TagFilter } from "@/components/tag-filter";
import { getBookmarks, updateBookmarkOrder } from "@/lib/firestore";
import type { Bookmark } from "@/types";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Frown } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// A default user ID for the public version of the app.
const PUBLIC_USER_ID = "public-user";

export default function DashboardPage() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [draggedBookmark, setDraggedBookmark] = useState<Bookmark | null>(null);
  const { toast } = useToast();

  const fetchBookmarks = async () => {
    setLoading(true);
    setError(null);
    try {
      const userBookmarks = await getBookmarks(PUBLIC_USER_ID);
      setBookmarks(userBookmarks);
    } catch (e) {
      setError("Failed to fetch your bookmarks. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookmarks();
  }, []);

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    bookmarks.forEach((bookmark) => {
      bookmark.tags.forEach((tag) => tags.add(tag));
    });
    return Array.from(tags).sort();
  }, [bookmarks]);

  const filteredBookmarks = useMemo(() => {
    if (!activeTag) return bookmarks;
    return bookmarks.filter((bookmark) => bookmark.tags.includes(activeTag));
  }, [bookmarks, activeTag]);

  const onBookmarkAdded = () => {
    fetchBookmarks();
    setActiveTag(null);
  };
  
  const onBookmarkDeleted = () => {
    fetchBookmarks();
  };

  const handleDragStart = (bookmark: Bookmark) => {
    setDraggedBookmark(bookmark);
  };

  const handleDragEnd = () => {
    setDraggedBookmark(null);
  };

  const handleDrop = async (targetBookmark: Bookmark) => {
    if (!draggedBookmark || draggedBookmark.id === targetBookmark.id) {
      setDraggedBookmark(null);
      return;
    }

    const originalBookmarks = [...bookmarks];
    
    const draggedIndex = bookmarks.findIndex((b) => b.id === draggedBookmark.id);
    const targetIndex = bookmarks.findIndex((b) => b.id === targetBookmark.id);

    if (draggedIndex === -1 || targetIndex === -1) {
      setDraggedBookmark(null);
      return;
    }

    const reorderedBookmarks = [...bookmarks];
    const [draggedItem] = reorderedBookmarks.splice(draggedIndex, 1);
    reorderedBookmarks.splice(targetIndex, 0, draggedItem);
    setBookmarks(reorderedBookmarks);

    const itemAfter = reorderedBookmarks[targetIndex - 1];
    const itemBefore = reorderedBookmarks[reorderedBookmarks.findIndex(b => b.id === draggedItem.id) + 1];

    let newOrder;
    if (itemAfter && itemBefore) {
      newOrder = (itemAfter.order + itemBefore.order) / 2;
    } else if (itemAfter) {
      newOrder = itemAfter.order - 1000;
    } else if (itemBefore) {
      newOrder = itemBefore.order + 1000;
    } else {
      newOrder = Date.now();
    }

    try {
      await updateBookmarkOrder(draggedBookmark.id, newOrder);
      setBookmarks(prev => prev.map(b => b.id === draggedBookmark.id ? {...b, order: newOrder} : b));
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Reorder failed",
        description: "Could not save the new link order.",
      });
      setBookmarks(originalBookmarks);
    } finally {
      setDraggedBookmark(null);
    }
  };


  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="flex flex-col items-start justify-between gap-4 border-b pb-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Your Links</h1>
          <p className="text-muted-foreground">
            All your saved links in one place.
          </p>
        </div>
        <AddBookmarkDialog onBookmarkAdded={onBookmarkAdded} />
      </div>

      <div className="mt-6">
        <TagFilter
          tags={allTags}
          activeTag={activeTag}
          onTagClick={setActiveTag}
        />
      </div>

      <div className="mt-8">
        {loading && (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(3)].map((_, i) => (
              <Skeleton key={i} className="h-48 rounded-lg" />
            ))}
          </div>
        )}
        {error && (
          <Alert variant="destructive">
             <Frown className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        {!loading && !error && (
          <BookmarkList 
            bookmarks={filteredBookmarks} 
            onBookmarkDeleted={onBookmarkDeleted}
            draggedBookmark={draggedBookmark}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            onDrop={handleDrop}
            isFiltered={!!activeTag}
          />
        )}
         {!loading && !error && filteredBookmarks.length === 0 && bookmarks.length > 0 && (
           <div className="mt-16 text-center">
            <h3 className="text-xl font-semibold">No links found</h3>
            <p className="text-muted-foreground">No links match the tag "{activeTag}".</p>
          </div>
        )}
      </div>
    </div>
  );
}
