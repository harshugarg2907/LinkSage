
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  where,
  orderBy,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
import { db } from "./firebase";
import type { Bookmark } from "@/types";

const BOOKMARKS_COLLECTION = "bookmarks";

export async function addBookmark(
  userId: string,
  data: {
    url: string;
    title: string;
    summary: string;
    tags: string[];
    faviconUrl: string;
  }
) {
  try {
    const docRef = await addDoc(collection(db, BOOKMARKS_COLLECTION), {
      userId,
      ...data,
      createdAt: serverTimestamp(),
      order: Date.now(),
    });
    return docRef.id;
  } catch (error) {
    console.error("Error adding bookmark: ", error);
    throw new Error("Failed to add bookmark.");
  }
}

export async function getBookmarks(userId: string): Promise<Bookmark[]> {
  try {
    const q = query(
      collection(db, BOOKMARKS_COLLECTION),
      where("userId", "==", userId),
      orderBy("order", "desc")
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(
      (doc) => ({ id: doc.id, ...doc.data() } as Bookmark)
    );
  } catch (error) {
    console.error("Error getting bookmarks: ", error);
    throw new Error("Failed to fetch bookmarks.");
  }
}

export async function deleteBookmark(bookmarkId: string) {
  try {
    await deleteDoc(doc(db, BOOKMARKS_COLLECTION, bookmarkId));
  } catch (error) {
    console.error("Error deleting bookmark: ", error);
    throw new Error("Failed to delete bookmark.");
  }
}

export async function updateBookmarkOrder(bookmarkId: string, newOrder: number) {
  try {
    const bookmarkRef = doc(db, BOOKMARKS_COLLECTION, bookmarkId);
    await updateDoc(bookmarkRef, {
      order: newOrder,
    });
  } catch (error) {
    console.error("Error updating bookmark order: ", error);
    throw new Error("Failed to update bookmark order.");
  }
}
