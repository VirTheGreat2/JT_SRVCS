export type MotionPreferenceMode = "system" | "full" | "reduced";

export const MOTION_PREFERENCE_STORAGE_KEY = "jt-motion-preference";

export function parseStoredMotionMode(
  raw: string | null | undefined
): MotionPreferenceMode {
  if (raw === "full" || raw === "reduced" || raw === "system") {
    return raw;
  }
  return "system";
}

export function resolveReducedMotion(
  mode: MotionPreferenceMode,
  osPrefersReduced: boolean
): boolean {
  if (mode === "full") return false;
  if (mode === "reduced") return true;
  return osPrefersReduced;
}

export function getMotionStatusSummary(
  mode: MotionPreferenceMode,
  osPrefersReduced: boolean
): string {
  if (mode === "full") {
    return "Full Cinematic Motion Active";
  }
  if (mode === "reduced") {
    return "Reduced Motion Active";
  }
  return osPrefersReduced
    ? "Following Device (Reduced Motion Detected)"
    : "Following Device (Full Cinematic Active)";
}
