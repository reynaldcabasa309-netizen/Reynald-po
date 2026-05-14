import { Router, type IRouter, type Request, type Response } from "express";

const router: IRouter = Router();

async function getAvatars(userIds: number[]): Promise<Record<number, string>> {
  if (userIds.length === 0) return {};
  try {
    const res = await fetch(
      `https://thumbnails.roblox.com/v1/users/avatar-headshot?userIds=${userIds.join(",")}&size=150x150&format=Png&isCircular=false`,
    );
    const data = await res.json() as { data: { targetId: number; imageUrl: string }[] };
    const map: Record<number, string> = {};
    for (const item of data.data ?? []) {
      map[item.targetId] = item.imageUrl;
    }
    return map;
  } catch {
    return {};
  }
}

router.get("/roblox/search", async (req: Request, res: Response) => {
  res.set("Cache-Control", "no-store");
  const keyword = String(req.query["keyword"] ?? "").trim();
  if (!keyword || keyword.length < 3) {
    res.json({ users: [] });
    return;
  }
  try {
    const searchRes = await fetch(
      `https://users.roblox.com/v1/users/search?keyword=${encodeURIComponent(keyword)}&limit=10`,
    );
    const searchData = await searchRes.json() as {
      data: { id: number; name: string; displayName: string; hasVerifiedBadge: boolean }[];
    };
    const users = searchData.data ?? [];
    const ids = users.map((u) => u.id);
    const avatars = await getAvatars(ids);
    res.json({
      users: users.map((u) => ({
        name: u.displayName || u.name,
        username: u.name,
        avatar: avatars[u.id] ?? "",
        verified: u.hasVerifiedBadge ?? false,
      })),
    });
  } catch {
    res.json({ users: [] });
  }
});

router.post("/roblox/users/lookup", async (req: Request, res: Response) => {
  res.set("Cache-Control", "no-store");
  const { usernames } = req.body as { usernames?: string[] };
  if (!Array.isArray(usernames) || usernames.length === 0) {
    res.json({ users: [] });
    return;
  }
  try {
    const lookupRes = await fetch("https://users.roblox.com/v1/usernames/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ usernames, excludeBannedUsers: false }),
    });
    const lookupData = await lookupRes.json() as {
      data: { id: number; name: string; displayName: string; requestedUsername: string; hasVerifiedBadge: boolean }[];
    };
    const users = lookupData.data ?? [];
    const ids = users.map((u) => u.id);
    const avatars = await getAvatars(ids);
    res.json({
      users: users.map((u) => ({
        name: u.displayName || u.name,
        username: u.name,
        avatar: avatars[u.id] ?? "",
        verified: u.hasVerifiedBadge ?? false,
      })),
    });
  } catch {
    res.json({ users: [] });
  }
});

export default router;
