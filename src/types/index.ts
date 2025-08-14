import type { Timestamp } from "firebase/firestore";

export interface Bookmark {
  id: string;
  userId: string;
  url: string;
  title: string;
  summary: string;
  tags: string[];
  faviconUrl: string;
  createdAt: Timestamp;
  order: number;
}
