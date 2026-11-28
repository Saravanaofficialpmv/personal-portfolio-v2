import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { db, doc, getDoc, runTransaction } from "@/lib/firebase";

export const dynamic = "force-dynamic";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "visitor-count.json");
const STATS_COLLECTION = "stats";
const VISITORS_DOC_ID = "visitors";
const INITIAL_FALLBACK_COUNT = 39;

function getLocalCount(): number {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const data = fs.readFileSync(DATA_FILE, "utf-8");
      const parsed = JSON.parse(data);
      if (typeof parsed.count === "number" && !isNaN(parsed.count)) {
        return parsed.count;
      }
    }
  } catch {
    // Ignore read errors on serverless environments
  }
  return INITIAL_FALLBACK_COUNT;
}

function saveLocalCount(count: number): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(
      DATA_FILE,
      JSON.stringify({ count, lastUpdated: new Date().toISOString() }, null, 2),
      "utf-8"
    );
  } catch {
    // Ignore write errors on read-only serverless filesystems (e.g. Vercel)
  }
}

async function getFirestoreCount(): Promise<number | null> {
  try {
    const docRef = doc(db, STATS_COLLECTION, VISITORS_DOC_ID);
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      const data = snap.data();
      if (typeof data?.count === "number" && !isNaN(data.count)) {
        return data.count;
      }
    }
    // Seed Firestore with local count if document does not exist yet
    const seedCount = getLocalCount();
    await runTransaction(db, async (transaction) => {
      const current = await transaction.get(docRef);
      if (!current.exists()) {
        transaction.set(docRef, {
          count: seedCount,
          lastUpdated: new Date().toISOString(),
        });
      }
    });
    return seedCount;
  } catch (error) {
    console.error("Firestore read error:", error);
    return null;
  }
}

async function incrementFirestoreCount(): Promise<number | null> {
  try {
    const docRef = doc(db, STATS_COLLECTION, VISITORS_DOC_ID);
    const seedCount = getLocalCount();

    const newCount = await runTransaction(db, async (transaction) => {
      const snap = await transaction.get(docRef);
      const currentCount =
        snap.exists() && typeof snap.data()?.count === "number"
          ? snap.data().count
          : seedCount;
      const nextCount = currentCount + 1;
      transaction.set(
        docRef,
        {
          count: nextCount,
          lastUpdated: new Date().toISOString(),
        },
        { merge: true }
      );
      return nextCount;
    });

    return newCount;
  } catch (error) {
    console.error("Firestore increment error:", error);
    return null;
  }
}

export async function GET() {
  const remoteCount = await getFirestoreCount();
  if (remoteCount !== null) {
    saveLocalCount(remoteCount);
    return NextResponse.json(
      { count: remoteCount },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  }

  const localCount = getLocalCount();
  return NextResponse.json(
    { count: localCount },
    { headers: { "Cache-Control": "no-store, max-age=0" } }
  );
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const isNewVisitor = body.isNewVisitor === true;

    if (isNewVisitor) {
      const remoteCount = await incrementFirestoreCount();
      if (remoteCount !== null) {
        saveLocalCount(remoteCount);
        return NextResponse.json({ count: remoteCount });
      }

      const newLocalCount = getLocalCount() + 1;
      saveLocalCount(newLocalCount);
      return NextResponse.json({ count: newLocalCount });
    } else {
      const remoteCount = await getFirestoreCount();
      if (remoteCount !== null) {
        saveLocalCount(remoteCount);
        return NextResponse.json({ count: remoteCount });
      }

      const localCount = getLocalCount();
      return NextResponse.json({ count: localCount });
    }
  } catch (error) {
    console.error("Error handling visitor count request:", error);
    const localCount = getLocalCount();
    return NextResponse.json({ count: localCount }, { status: 500 });
  }
}
