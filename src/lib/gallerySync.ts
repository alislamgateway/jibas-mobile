import { db, collection, doc, setDoc, serverTimestamp } from "@/firebase";

export async function syncGallery() {
  try {
    const response = await fetch("/api/jbsvcr/gallery");
    const result = await response.json();
    
    if (result.status === "sukses" && Array.isArray(result.data)) {
      const galleryRef = collection(db, "gallery");
      
      for (const item of result.data) {
        const galleryDocId = `gallery_${item.replid}`;
        await setDoc(doc(galleryRef, galleryDocId), {
          ...item,
          syncedAt: serverTimestamp()
        }, { merge: true });
      }
      console.log("Gallery sync completed successfully");
    }
  } catch (error) {
    console.error("Error syncing gallery:", error);
  }
}
