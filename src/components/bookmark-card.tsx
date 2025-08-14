
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Link2, Trash2, Loader2, GripVertical } from "lucide-react";
import type { Bookmark } from "@/types";
import { deleteBookmark } from "@/lib/firestore";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

type BookmarkCardProps = {
  bookmark: Bookmark;
  onBookmarkDeleted: () => void;
  draggedBookmark: Bookmark | null;
  onDragStart: (bookmark: Bookmark) => void;
  onDragEnd: () => void;
  onDrop: (targetBookmark: Bookmark) => void;
  isDraggable: boolean;
};

export function BookmarkCard({
  bookmark,
  onBookmarkDeleted,
  draggedBookmark,
  onDragStart,
  onDragEnd,
  onDrop,
  isDraggable,
}: BookmarkCardProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const { toast } = useToast();

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await deleteBookmark(bookmark.id);
      toast({
        title: "Bookmark Deleted",
        description: `"${bookmark.title}" has been removed.`,
      });
      onBookmarkDeleted();
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to delete bookmark.",
      });
      setIsDeleting(false);
    }
  };

  const isDragging = draggedBookmark?.id === bookmark.id;

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    if (!isDraggable || isDragging) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    if (!isDraggable || isDragging) return;
    e.preventDefault();
    onDrop(bookmark);
    setIsDragOver(false);
  };

  return (
    <Card
      draggable={isDraggable}
      onDragStart={() => isDraggable && onDragStart(bookmark)}
      onDragEnd={onDragEnd}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      className={cn(
        "flex flex-col transition-all duration-200",
        isDraggable ? "cursor-grab" : "",
        isDragging
          ? "opacity-30 scale-95 cursor-grabbing"
          : "opacity-100 scale-100",
        isDragOver ? "ring-2 ring-primary ring-offset-2" : ""
      )}
    >
      <CardHeader>
        <div className="flex items-start gap-3">
          {isDraggable && (
            <span className="text-muted-foreground pt-1 touch-none">
              <GripVertical className="h-5 w-5" />
            </span>
          )}
          <Image
            src={bookmark.faviconUrl}
            alt={`${bookmark.title} favicon`}
            width={32}
            height={32}
            className="mt-1 rounded-md border"
            unoptimized
            data-ai-hint="logo"
          />
          <div className="flex-1">
            <CardTitle className="text-lg">
              <Link
                href={bookmark.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                {bookmark.title}
              </Link>
            </CardTitle>
            <CardDescription className="truncate text-xs">
              {bookmark.url}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <Accordion type="single" collapsible>
          <AccordionItem value="item-1">
            <AccordionTrigger>AI Summary</AccordionTrigger>
            <AccordionContent className="text-sm text-muted-foreground">
              {bookmark.summary}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
      <CardFooter className="flex flex-col items-start gap-4">
        {bookmark.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {bookmark.tags.map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>
        )}
        <div className="flex w-full items-center justify-end space-x-2">
          <Button variant="ghost" size="sm" asChild>
            <Link href={bookmark.url} target="_blank" rel="noopener noreferrer">
              <Link2 className="mr-2 h-4 w-4" />
              Visit
            </Link>
          </Button>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="ghost" size="sm" className="text-destructive hover:bg-destructive/10 hover:text-destructive">
                <Trash2 className="h-4 w-4" />
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete the
                  bookmark for "{bookmark.title}".
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                >
                  {isDeleting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </CardFooter>
    </Card>
  );
}
