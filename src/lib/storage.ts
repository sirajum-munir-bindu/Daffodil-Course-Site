import { put } from "@vercel/blob";
import crypto from "crypto";
import { mkdir, writeFile } from "fs/promises";
import path from "path";

export type StorageProvider = "local" | "vercel-blob" | "url";

const ALLOWED_MIME_TYPES: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
};

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export function getStorageProvider(): StorageProvider {
  const raw = (process.env.IMAGE_STORAGE_PROVIDER || "local").toLowerCase();
  if (raw === "vercel-blob" && process.env.BLOB_READ_WRITE_TOKEN) {
    return "vercel-blob";
  }
  if (raw === "url") return "url";
  return "local";
}

export interface UploadResult {
  url: string;
  provider: StorageProvider;
  filename: string;
}

export async function uploadImageFile(file: File): Promise<UploadResult> {
  const ext = ALLOWED_MIME_TYPES[file.type];
  if (!ext) {
    throw new Error("Unsupported file type. Upload JPG, PNG, WebP, or GIF images.");
  }

  if (file.size <= 0 || file.size > MAX_FILE_SIZE_BYTES) {
    throw new Error("Image must be between 1 byte and 5 MB.");
  }

  const provider = getStorageProvider();
  if (provider === "url") {
    throw new Error(
      "Direct file uploads are disabled (IMAGE_STORAGE_PROVIDER=url). Please paste an HTTPS image URL."
    );
  }

  const safeId = crypto.randomBytes(12).toString("hex");
  const filename = `skilljobs-${Date.now()}-${safeId}${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  if (provider === "vercel-blob") {
    const blob = await put(`courses/${filename}`, buffer, {
      access: "public",
      contentType: file.type,
    });
    return {
      url: blob.url,
      provider: "vercel-blob",
      filename,
    };
  }

  // Local filesystem storage (development / self-hosted)
  const uploadsDir = path.join(process.cwd(), "public", "uploads");
  await mkdir(uploadsDir, { recursive: true });
  const destination = path.join(uploadsDir, filename);
  await writeFile(destination, buffer);

  return {
    url: `/uploads/${filename}`,
    provider: "local",
    filename,
  };
}
