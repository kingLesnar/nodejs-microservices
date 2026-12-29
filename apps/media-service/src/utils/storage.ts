import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { randomUUID } from "node:crypto";
async function getClientInfo() {
  const endpoint = process.env.AWS_ENDPOINT_URL_S3;
  const accesskeyId = process.env.AWS_ACCESS_KEY_ID;
  const secretAccesskey = process.env.AWS_SECRET_ACCESS_KEY;
  const region = process.env.AWS_REGION;

  if (!endpoint || !accesskeyId || !secretAccesskey || !region) {
    throw new Error("Storage env's are missing");
  }

  return new S3Client({
    region,
    endpoint,
    credentials: {
      accessKeyId: accesskeyId,
      secretAccessKey: secretAccesskey,
    },
    forcePathStyle: true,
  });
}

export async function uploadBuffer(
  buffer: Buffer,
  contentType: "image/jpeg",
): Promise<{ imageUrl: string; publicId: string }> {
  const bucket = process.env.STORAGE_BUCKET;
  const endpoint = process.env.AWS_ENDPOINT_URL_S3;

  if (!bucket || !endpoint) {
    throw new Error("Endpoint or Bucket are not present");
  }

  const Key = `support-tasks/${randomUUID()}`;

  (await getClientInfo()).send(
    new PutObjectCommand({
      Bucket: bucket,
      Key,
      Body: buffer,
      ContentType: contentType,
    }),
  );

  const baseUrl = endpoint.endsWith("/") ? endpoint.slice(0, 1) : endpoint;

  return { publicId: Key, imageUrl: `${baseUrl}/${bucket}/${Key}` };
}
