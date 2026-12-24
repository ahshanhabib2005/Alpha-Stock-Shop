import {
  collection,
  doc,
  setDoc,
  deleteDoc,
  onSnapshot,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { db } from "./firebase-config.js";

export const PRODUCTS_COL = "products";
export const MEMOS_COL = "memos";
export const CACHE_KEY = "alpha_stock_catalog_v1";

export function calcSalePrice(regular, pct) {
  const r = Math.max(0, Number(regular) || 0);
  const d = Math.min(95, Math.max(0, Number(pct) || 0));
  return Math.round(r * (1 - d / 100));
}

export function saveCache(list) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(list));
    window.dispatchEvent(new Event("alpha_catalog_updated"));
  } catch (_) {}
}

export function loadCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (_) {
    return [];
  }
}

export async function upsertProduct(item) {
  const code = String(item.code || item.model || Date.now()).trim();
  const regularPrice = Math.max(0, Number(item.regularPrice ?? item.old ?? item.price ?? 0));
  const discountPct = Math.min(95, Math.max(0, Number(item.discountPct ?? 0)));

  const payload = {
    code,
    model: code,
    name: String(item.name || "").trim(),
    cat: String(item.cat || "General").trim(),
    type: item.type || "new",
    icon: item.icon || "📦",
    regularPrice,
    discountPct,
    price: calcSalePrice(regularPrice, discountPct),
    stock: Math.max(0, Number(item.stock) || 0),
    img: item.img || "",
    info: item.info || item.desc || "",
    updatedAt: serverTimestamp()
  };

  await setDoc(doc(db, PRODUCTS_COL, code), payload, { merge: true });
  return payload;
}

export async function removeProduct(code) {
  await deleteDoc(doc(db, PRODUCTS_COL, String(code).trim()));
}

export function subscribeProducts(onChange) {
  return onSnapshot(
    collection(db, PRODUCTS_COL),
    (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, code: d.id, ...d.data() }));
      saveCache(list);
      onChange(list);
    },
    () => {
      onChange(loadCache());
    }
  );
}

export async function saveMemoToCloud(memo) {
  const id = String(memo.memoNo || Date.now()).replace(/[^a-zA-Z0-9_-]/g, "");
  await setDoc(doc(db, MEMOS_COL, id), {
    ...memo,
    createdAt: serverTimestamp()
  }, { merge: true });
}