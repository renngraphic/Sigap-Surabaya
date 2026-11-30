import { mkdir, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  DeleteObjectCommand,
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";

const EXTENSION_BY_MIME: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export const MIME_BY_EXTENSION: Record<string, string> = {
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};

const BUCKET = "sigap-bukti";

let s3: S3Client | null = null;

function cloudStorage(): { client: S3Client; bucket: string } | null {
  const endpoint = process.env.AWS_ENDPOINT_URL_S3;
  const accessKeyId = process.env.AWS_ACCESS_KEY_ID;
  const secretAccessKey = process.env.AWS_SECRET_ACCESS_KEY;
  const region = process.env.AWS_REGION;
  if (!endpoint && !accessKeyId && !secretAccessKey && !region) return null;
  if (!endpoint || !accessKeyId || !secretAccessKey || !region) {
    throw new Error("Konfigurasi Neon Storage tidak lengkap.");
  }
  s3 ??= new S3Client({
    region,
    endpoint,
    forcePathStyle: true,
    credentials: { accessKeyId, secretAccessKey },
  });
  return { client: s3, bucket: BUCKET };
}

function localPath(photoKey: string): string {
  return path.join(process.cwd(), "storage", "evidence", photoKey);
}

export async function savePhoto(trackingCode: string, photo: File): Promise<string> {
  const extension = EXTENSION_BY_MIME[photo.type];
  if (!extension) throw new Error("Jenis foto tidak didukung.");

  const photoKey = `${trackingCode}.${extension}`;
  const bytes = Buffer.from(await photo.arrayBuffer());
  const cloud = cloudStorage();

  if (cloud) {
    await cloud.client.send(
      new PutObjectCommand({
        Bucket: cloud.bucket,
        Key: photoKey,
        Body: bytes,
        ContentType: photo.type,
      }),
    );
    return photoKey;
  }

  await mkdir(path.dirname(localPath(photoKey)), { recursive: true });
  await writeFile(localPath(photoKey), bytes);
  return photoKey;
}

export async function readPhoto(photoKey: string): Promise<Uint8Array | null> {
  const cloud = cloudStorage();
  if (cloud) {
    try {
      const result = await cloud.client.send(
        new GetObjectCommand({ Bucket: cloud.bucket, Key: photoKey }),
      );
      return result.Body ? await result.Body.transformToByteArray() : null;
    } catch {
      return null;
    }
  }

  try {
    return new Uint8Array(await readFile(localPath(photoKey)));
  } catch {
    return null;
  }
}

export async function removePhoto(photoKey: string): Promise<void> {
  const cloud = cloudStorage();
  if (cloud) {
    await cloud.client
      .send(new DeleteObjectCommand({ Bucket: cloud.bucket, Key: photoKey }))
      .catch(() => {});
    return;
  }

  await unlink(localPath(photoKey)).catch(() => {});
}
