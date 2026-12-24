export const DEFAULT_OPTIMIZED_IMAGE_HOSTNAMES = [
  "images.unsplash.com",
  "res.cloudinary.com",
  "*.public.blob.vercel-storage.com",
  "images.pexels.com",
] as const;

export function getExtraImageHostnames(): string[] {
  return (process.env.NEXT_PUBLIC_IMAGE_HOSTNAMES || "")
    .split(",")
    .map((hostname) => hostname.trim().toLowerCase())
    .filter(Boolean);
}

export function getAllowedImageHostnames(): string[] {
  return [...DEFAULT_OPTIMIZED_IMAGE_HOSTNAMES, ...getExtraImageHostnames()];
}

function matchesHostnamePattern(hostname: string, pattern: string): boolean {
  const lowerHost = hostname.toLowerCase();
  const lowerPattern = pattern.toLowerCase();

  if (lowerPattern.startsWith("**.")) {
    const suffix = lowerPattern.slice(2);
    return lowerHost.endsWith(suffix) && lowerHost.length > suffix.length;
  }

  if (lowerPattern.startsWith("*.")) {
    const suffix = lowerPattern.slice(1);
    if (!lowerHost.endsWith(suffix)) return false;
    const prefix = lowerHost.slice(0, -suffix.length);
    return prefix.length > 0 && !prefix.includes(".");
  }

  return lowerHost === lowerPattern;
}

/**
 * Returns true when an image URL should bypass Next.js's built-in optimizer
 * (e.g. arbitrary public HTTP/HTTPS hosts not listed in `images.remotePatterns`),
 * so any valid public URL renders reliably without open-proxy risk.
 */
export function shouldSkipImageOptimization(src: string | null | undefined): boolean {
  if (!src) return true;
  const trimmed = src.trim();
  if (!trimmed) return true;

  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return false;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:" || parsed.port !== "") {
      return true;
    }

    return !getAllowedImageHostnames().some((pattern) =>
      matchesHostnamePattern(parsed.hostname, pattern)
    );
  } catch {
    return true;
  }
}
