import { Router, type IRouter, type Request, type Response } from "express";
import { randomBytes } from "crypto";

const router: IRouter = Router();

interface KeyEntry {
  key: string;
  label: string;
  lifetime: string;
  createdAt: number;
}

const keysStore: KeyEntry[] = [];

const ADMIN_EMAIL = "admin@koroshubs.com";
const ADMIN_PASS = "admin123";

function isAdmin(req: Request): boolean {
  return (
    req.headers["x-admin-email"] === ADMIN_EMAIL &&
    req.headers["x-admin-pass"] === ADMIN_PASS
  );
}

function generateKeyString(): string {
  const seg = () => randomBytes(2).toString("hex").toUpperCase();
  return `${seg()}-${seg()}-${seg()}-${seg()}`;
}

router.get("/keys", (req: Request, res: Response) => {
  if (!isAdmin(req)) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  res.json({ keys: keysStore });
});

router.post("/keys", (req: Request, res: Response) => {
  if (!isAdmin(req)) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  const { label = "Unnamed key", lifetime = "never" } = req.body as { label?: string; lifetime?: string };
  const entry: KeyEntry = {
    key: generateKeyString(),
    label,
    lifetime,
    createdAt: Date.now(),
  };
  keysStore.push(entry);
  res.json({ key: entry });
});

router.delete("/keys/:key", (req: Request, res: Response) => {
  if (!isAdmin(req)) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  const { key } = req.params;
  const idx = keysStore.findIndex((e) => e.key === key);
  if (idx === -1) {
    res.status(404).json({ error: "Key not found" });
    return;
  }
  keysStore.splice(idx, 1);
  res.json({ success: true });
});

router.get("/keys/validate/:key", (req: Request, res: Response) => {
  const { key } = req.params;
  const entry = keysStore.find((e) => e.key === key.toUpperCase());
  if (!entry) {
    res.json({ valid: false, reason: "not_found" });
    return;
  }

  const lifetimeDurations: Record<string, number | null> = {
    never: null,
    "1d": 24 * 60 * 60 * 1000,
    "3d": 3 * 24 * 60 * 60 * 1000,
    "7d": 7 * 24 * 60 * 60 * 1000,
  };
  const dur = lifetimeDurations[entry.lifetime] ?? null;
  if (dur !== null && Date.now() > entry.createdAt + dur) {
    res.json({ valid: false, reason: "expired" });
    return;
  }

  res.json({ valid: true });
});

export default router;
