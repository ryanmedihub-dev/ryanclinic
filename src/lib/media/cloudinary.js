import "server-only";
import { v2 as cloudinary } from "cloudinary";

let testCloudinaryAdapter = null;

export function setCloudinaryAdapterForTests(adapter) {
  if (
    process.env.NODE_ENV === "production" &&
    process.env.RYAN_TEST_MODE !== "1"
  ) {
    throw new Error("Test Cloudinary adapter cannot be set in production.");
  }
  testCloudinaryAdapter = adapter || null;
}

/**
 * Validates server-side Cloudinary credentials without ever logging secrets.
 * Note: Rendering existing articles with public URLs does NOT require these.
 */
export function getCloudinaryConfigStatus() {
  const cloudName = String(process.env.CLOUDINARY_CLOUD_NAME || "").trim();
  const apiKey = String(process.env.CLOUDINARY_API_KEY || "").trim();
  const apiSecret = String(process.env.CLOUDINARY_API_SECRET || "").trim();

  if (!cloudName || !apiKey || !apiSecret) {
    return {
      configured: false,
      valid: false,
      reason: "missing_cloudinary_credentials",
    };
  }

  return {
    configured: true,
    valid: true,
    cloudName,
    reason: null,
  };
}

function configureSdk() {
  const status = getCloudinaryConfigStatus();
  if (!status.configured || !status.valid) {
    const err = new Error(`Cloudinary configuration error: ${status.reason}`);
    err.code = status.reason;
    throw err;
  }

  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME.trim(),
    api_key: process.env.CLOUDINARY_API_KEY.trim(),
    api_secret: process.env.CLOUDINARY_API_SECRET.trim(),
    secure: true,
  });
}

/**
 * Signed server-side buffer upload to Cloudinary (never unsigned presets).
 */
export async function uploadBufferToCloudinary(
  buffer,
  { folder, publicIdPrefix, format }
) {
  if (testCloudinaryAdapter) {
    return testCloudinaryAdapter.uploadBuffer(buffer, {
      folder,
      publicIdPrefix,
      format,
    });
  }

  configureSdk();

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder,
        public_id: `${publicIdPrefix}-${Date.now()}`,
        resource_type: "image",
        overwrite: false,
        unique_filename: true,
      },
      (error, result) => {
        if (error) {
          reject(new Error(`Cloudinary upload failed: ${error.message || "unknown error"}`));
          return;
        }
        resolve(result);
      }
    );

    uploadStream.end(buffer);
  });
}
