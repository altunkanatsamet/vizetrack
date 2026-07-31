import * as FileSystem from "expo-file-system/legacy";

import { generateId } from "@/lib/id";
import { nowIso } from "@/lib/date";
import type { UploadedFile } from "@/types";

const DOCUMENTS_DIR = FileSystem.documentDirectory
  ? `${FileSystem.documentDirectory}visatrack-documents/`
  : null;

async function ensureDir(): Promise<void> {
  if (!DOCUMENTS_DIR) return;
  const info = await FileSystem.getInfoAsync(DOCUMENTS_DIR);
  if (!info.exists) {
    await FileSystem.makeDirectoryAsync(DOCUMENTS_DIR, { intermediates: true });
  }
}

export async function persistPickedFile(
  sourceUri: string,
  fileName: string,
  mimeType: string
): Promise<UploadedFile> {
  if (!DOCUMENTS_DIR) {
    return { uri: sourceUri, name: fileName, mimeType, size: 0, uploadedAt: nowIso() };
  }
  await ensureDir();
  const extension = fileName.includes(".") ? fileName.split(".").pop() : "dat";
  const destUri = `${DOCUMENTS_DIR}${generateId()}.${extension}`;
  await FileSystem.copyAsync({ from: sourceUri, to: destUri });
  const info = await FileSystem.getInfoAsync(destUri);

  return {
    uri: destUri,
    name: fileName,
    mimeType,
    size: info.exists && "size" in info ? info.size ?? 0 : 0,
    uploadedAt: nowIso(),
  };
}

export async function deletePersistedFile(uri: string): Promise<void> {
  if (!uri) return;
  await FileSystem.deleteAsync(uri, { idempotent: true }).catch(() => {});
}

export async function readFileAsBase64(uri: string): Promise<string> {
  return FileSystem.readAsStringAsync(uri, { encoding: FileSystem.EncodingType.Base64 });
}
