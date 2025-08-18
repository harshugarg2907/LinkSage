"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Loader2, Plus, Wand2 } from "lucide-react";
import { addBookmark } from "@/lib/firestore";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import { summarizeUrl } from "@/ai/flows/summarize-url";
import { Textarea } from "./ui/textarea";

const formSchema = z.object({
  url: z.string().url({ message: "Please enter a valid URL." }),
  title: z.string().min(1, { message: "Title is required." }),
  tags: z.string().optional(),
  summary: z.string().optional(),
});

type AddBookmarkDialogProps = {
  onBookmarkAdded: () => void;
};

export function AddBookmarkDialog({ onBookmarkAdded }: AddBookmarkDialogProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isSummarizing, setIsSummarizing] = useState(false);
  const { toast } = useToast();
  const { user } = useAuth();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      url: "",
      title: "",
      tags: "",
      summary: "",
    },
  });

  const handleSummarize = async () => {
    const url = form.getValues("url");
    if (!url) {
      form.setError("url", {
        type: "manual",
        message: "Please enter a URL to summarize.",
      });
      return;
    }
    setIsSummarizing(true);
    try {
      const result = await summarizeUrl({ url });
      form.setValue("summary", result.summary);
      if (result.title) {
        form.setValue("title", result.title);
      }
      toast({
        title: "Summary Generated",
        description: "The AI summary has been added.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Summarization Failed",
        description: "Could not generate a summary for this URL.",
      });
    } finally {
      setIsSummarizing(false);
    }
  };

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    if (!user) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "You must be signed in to add a bookmark.",
      });
      return;
    }

    setLoading(true);

    try {
      const tagsArray =
        values.tags
          ?.split(",")
          .map((tag) => tag.trim())
          .filter((tag) => tag) || [];
          
      const domain = new URL(values.url).hostname;
      const faviconUrl = `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;

      await addBookmark({
        url: values.url,
        title: values.title,
        summary: values.summary || "No summary provided.",
        tags: tagsArray,
        faviconUrl,
      }, user.uid);

      toast({
        title: "Bookmark Added",
        description: "Your link has been saved.",
      });

      onBookmarkAdded();
      setOpen(false);
      form.reset();
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to add bookmark. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => {
      setOpen(isOpen);
      if (!isOpen) {
        form.reset();
      }
    }}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="-ml-1 mr-2 h-4 w-4" />
          Add Link
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add a new link</DialogTitle>
          <DialogDescription>
            Save a new link to your collection. Click summarize to use AI.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
            <FormField
              control={form.control}
              name="url"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>URL</FormLabel>
                  <FormControl>
                    <Input placeholder="https://example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Title</FormLabel>
                  <FormControl>
                    <Input placeholder="My Awesome Link" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="summary"
              render={({ field }) => (
                <FormItem>
                   <div className="flex items-center justify-between">
                    <FormLabel>AI Summary</FormLabel>
                    <Button type="button" size="sm" variant="outline" onClick={handleSummarize} disabled={isSummarizing}>
                      {isSummarizing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                      {isSummarizing ? 'Summarizing...' : 'Generate'}
                    </Button>
                  </div>
                  <FormControl>
                     <Textarea placeholder="Click the magic wand to generate a title and summary." {...field} readOnly={isSummarizing} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="tags"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tags</FormLabel>
                  <FormControl>
                    <Input placeholder="tech, articles, interesting" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <DialogFooter>
                <Button type="submit" disabled={loading}>
                  {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Save Link
                </Button>
              </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
