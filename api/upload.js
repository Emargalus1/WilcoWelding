import { handleUpload } from "@vercel/blob/client";
import { put } from "@vercel/blob";
import convert from "heic-convert";
import { requireAdmin } from "../lib/auth.js";

const MAX_BYTES = 10 * 1024 * 1024;
const TYPES = new Set(["image/jpeg","image/png","image/webp","image/gif","image/heic","image/heif","image/heic-sequence","image/heif-sequence"]);

async function readBody(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BYTES) throw new Error("Image is larger than 10 MB.");
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  // Reliable server-side upload path used by Blog Admin.
  if (req.query?.direct === "1") {
    if (!requireAdmin(req, res)) return;
    try {
      const contentType = String(req.headers["content-type"] || "").split(";")[0].trim().toLowerCase();
      const rawName = String(req.query?.filename || "blog-image").slice(0,180);
      let safeName = rawName.replace(/[^A-Za-z0-9._-]+/g, "-") || "blog-image";
      const heicByName = /\.(heic|heif)$/i.test(safeName);
      const isHeicType = contentType === "image/heic" || contentType === "image/heif" || contentType === "image/heic-sequence" || contentType === "image/heif-sequence";
      const isGenericType = !contentType || contentType === "application/octet-stream";
      if (!TYPES.has(contentType) && !isHeicType && !(isGenericType && heicByName)) {
        return res.status(400).json({ error: `Unsupported image type: ${contentType || "unknown"}. Use JPG, PNG, WebP, GIF, HEIC, or HEIF.` });
      }

      let data = await readBody(req);
      if (!data.length) return res.status(400).json({ error: "The selected image is empty." });

      let uploadType = contentType;
      const isHeic = isHeicType || heicByName;
      if (isHeic) {
        data = Buffer.from(await convert({ buffer: data, format: "JPEG", quality: 0.9 }));
        uploadType = "image/jpeg";
        safeName = safeName.replace(/\.(heic|heif)$/i, "") + ".jpg";
      }

      const blob = await put(`uploads/blog-${Date.now()}-${safeName}`, data, {
        access: "public",
        contentType: uploadType,
        addRandomSuffix: true
      });
      return res.status(200).json({ url: blob.url, pathname: blob.pathname, convertedFromHeic: isHeic });
    } catch (error) {
      console.error("Direct blog image upload failed:", error);
      return res.status(400).json({ error: error instanceof Error ? error.message : "Could not upload the image." });
    }
  }

  // Existing Vercel Blob client-token flow remains available for other admin pages.
  const body = typeof req.body === "string" ? (() => { try { return JSON.parse(req.body); } catch { return null; } })() : req.body;
  const eventType = body?.type;
  if (eventType === "blob.generate-client-token" && !requireAdmin(req, res)) return;

  try {
    const json = await handleUpload({
      body: req.body,
      request: req,
      onBeforeGenerateToken: async () => ({
        allowedContentTypes: ["image/jpeg", "image/png", "image/webp", "image/gif", "image/heic", "image/heif"],
        maximumSizeInBytes: MAX_BYTES,
        addRandomSuffix: true,
        tokenPayload: JSON.stringify({ source: "wilco-admin" })
      }),
      onUploadCompleted: async ({ blob }) => {
        console.log("Wilco Welding image upload completed:", blob?.url || "unknown URL");
      }
    });
    return res.status(200).json(json);
  } catch (error) {
    console.error(error);
    return res.status(400).json({ error: "Could not authorize or complete the image upload." });
  }
}
