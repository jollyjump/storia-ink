// ============================================================
// The only file you need to edit.
//
// Both values below are PUBLIC by design. The Supabase anon key is
// meant to sit in the browser; access is controlled by the RLS policies
// in schema.sql, not by hiding this key.
//
// NEVER put the service_role key in here. That one bypasses RLS.
// ============================================================

export const SUPABASE_URL = "https://YOUR-PROJECT-ID.supabase.co";
export const SUPABASE_ANON_KEY = "YOUR-ANON-KEY";

// Where the map opens. Default: central Sofia.
export const MAP_CENTER = [42.6977, 23.3219];
export const MAP_ZOOM = 13;

// Photos are downscaled in the browser before upload, so phone photos
// don't eat the free storage tier.
export const MAX_IMAGE_WIDTH = 1400;
export const IMAGE_QUALITY = 0.82;
