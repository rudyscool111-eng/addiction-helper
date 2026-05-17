"use client";

import { openDB } from "idb";

const DB_NAME = "reset-local-db";
const STORE = "private-logs";

interface StoredItem<T> {
  key: string;
  value: T;
  updatedAt: string;
}

const hasWindow = typeof window !== "undefined";

async function getDb() {
  return openDB(DB_NAME, 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE, { keyPath: "key" });
      }
    },
  });
}

export async function savePrivateData<T>(key: string, value: T) {
  if (!hasWindow) return;

  try {
    const db = await getDb();
    const payload: StoredItem<T> = { key, value, updatedAt: new Date().toISOString() };
    await db.put(STORE, payload);
  } catch {
    window.localStorage.setItem(key, JSON.stringify({ value, updatedAt: new Date().toISOString() }));
  }
}

export async function getPrivateData<T>(key: string): Promise<T | null> {
  if (!hasWindow) return null;

  try {
    const db = await getDb();
    const item = (await db.get(STORE, key)) as StoredItem<T> | undefined;
    return item?.value ?? null;
  } catch {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw).value as T) : null;
  }
}

export async function exportPrivateData(keys: string[]) {
  const output: Record<string, unknown> = {};
  for (const key of keys) {
    output[key] = await getPrivateData(key);
  }
  return JSON.stringify(output, null, 2);
}
