// ============================================================
// Everything that talks to Supabase lives here.
// ============================================================

import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.4";
import {
  SUPABASE_URL,
  SUPABASE_ANON_KEY,
  MAX_IMAGE_WIDTH,
  IMAGE_QUALITY,
} from "./config.js";

export const isConfigured =
  !SUPABASE_URL.includes("YOUR-PROJECT-ID") &&
  !SUPABASE_ANON_KEY.includes("YOUR-ANON-KEY");

export const supabase = isConfigured
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

/** Loads all spots, newest first. */
export async function fetchSpots() {
  const { data, error } = await supabase
    .from("spots")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data || [];
}

/** Inserts a new spot. Status is always 'open' - the RLS policy enforces it too. */
export async function createSpot(spot) {
  const { data, error } = await supabase
    .from("spots")
    .insert([{ ...spot, status: "open" }])
    .select()
    .single();
  if (error) throw error;
  return data;
}

/** Flips a spot to done via the SECURITY DEFINER function in schema.sql. */
export async function markDone(spotId, afterPhotoUrl) {
  const { data, error } = await supabase.rpc("mark_done", {
    spot_id: spotId,
    after_photo: afterPhotoUrl,
  });
  if (error) throw error;
  return Array.isArray(data) ? data[0] : data;
}

/**
 * Shrinks an image in the browser, then uploads it.
 * Returns the public URL.
 */
export async function uploadPhoto(file) {
  const blob = await shrinkImage(file);
  const name = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}.jpg`;

  const { error } = await supabase.storage
    .from("photos")
    .upload(name, blob, { contentType: "image/jpeg", cacheControl: "3600" });
  if (error) throw error;

  const { data } = supabase.storage.from("photos").getPublicUrl(name);
  return data.publicUrl;
}

/** Canvas-based downscale. A 4 MB phone photo becomes roughly 200-400 KB. */
function shrinkImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read the file"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Could not decode the image"));
      img.onload = () => {
        const scale = Math.min(1, MAX_IMAGE_WIDTH / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        canvas.toBlob(
          (blob) => (blob ? resolve(blob) : reject(new Error("Encoding failed"))),
          "image/jpeg",
          IMAGE_QUALITY
        );
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
