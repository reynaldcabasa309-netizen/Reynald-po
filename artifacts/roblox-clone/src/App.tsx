import { useState, useEffect, useRef } from "react";

const BASE = import.meta.env.BASE_URL;
const img = (name: string) => `${BASE}images/${name}`;

const ROBLOX_LOGO = img("roblox-logo-DKvbWd-7-DKvbWd-7_1778413435506-DKvbWd-7.png");
const ROBUX_ICON = img("Picsart_26-05-09_17-15-17-322_1778414354500-DQe7oo_6.png");
const VERIFIED_BADGE = img("noFilter_1778565039161-D44oa91X.png");
const ROBLOX_PLUS = img("roblox-plus-DR1DI8K--DR1DI8K-_1778414354445-DR1DI8K-.png");
const RPG_BUNDLE = img("RPG_bundle_1778481858306-Cub7N9CR.webp");
const RIVALS_IMG = img("noFilter-1_1778481858346-BvBrZGc9.webp");

const VP_PACKAGES = [
  { main: 24000, bonus: 22500, extra: 1500, price: "$199.99" },
  { main: 11000, bonus: 10000, extra: 1000, price: "$99.99" },
  { main: 5250, bonus: 4500, extra: 750, price: "$49.99" },
  { main: 3625, bonus: 3150, extra: 475, price: "$34.99" },
  { main: 2000, bonus: 1700, extra: 300, price: "$19.99" },
];

const BP_PACKAGES = [
  { main: 1500, bonus: 1200, extra: 300, price: "$14.99", featured: false },
  { main: 1000, bonus: 800, extra: 200, price: "$9.99", featured: false },
  { main: 500, bonus: 400, extra: 100, price: "$4.99", featured: true },
];

const FAQ_ITEMS = [
  { q: "What are Robux?", a: "Robux is the virtual currency used on Roblox. Players can use Robux to purchase in-game items, accessories, game passes, and more." },
  { q: "Where are my Robux?", a: "Your Robux balance appears at the top-right of every Roblox page once you're logged in. If you recently purchased Robux and don't see them, wait a few minutes and refresh the page." },
  { q: "Do Robux expire?", a: "No, Robux do not expire. Once purchased, they remain in your account until you spend them." },
  { q: "How to redeem your gift card?", a: "Visit the Roblox Gift Card Redemption page, enter your code, and click Redeem. The Robux or credit will be added to your account immediately." },
];

const PLUS_FEATURES = [
  { icon: "diamond", label: "10% off in-game items, avatars, and more" },
  { icon: "send", label: "Send Robux for free" },
  { icon: "diamond2", label: "20% off these items after 2 months" },
  { icon: "trade", label: "Trade and resell limited items" },
  { icon: "server", label: "Free and unlimited private servers" },
  { icon: "publish", label: "Publish games and avatar items" },
];

const NAV_TABS = ["Charts", "Marketplace", "Create", "Robux"];
const ADMIN_EMAIL = "reynald@plshunt.com";
const ADMIN_PASS = "reynald";

function RobuxIcon({ size = 16, opacity = 1 }: { size?: number; opacity?: number }) {
  return <img src={ROBUX_ICON} alt="Robux" style={{ width: size, height: size, objectFit: "contain", opacity, flexShrink: 0 }} />;
}

function SearchIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="8" />
      <path d="M21 21l-4.35-4.35" />
    </svg>
  );
}

function SendIcon({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 2L11 13" />
      <path d="M22 2L15 22 11 13 2 9l20-7z" />
    </svg>
  );
}

function SettingsIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z" />
    </svg>
  );
}

function XIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function ChevronDownIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function SparkleIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2z" />
    </svg>
  );
}

function PlusFeatureIcon({ icon }: { icon: string }) {
  if (icon === "send") return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 2L11 13" /><path d="M22 2L15 22 11 13 2 9l20-7z" />
    </svg>
  );
  if (icon === "trade") return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M7 16V4m0 0L3 8m4-4l4 4M17 8v12m0 0l4-4m-4 4l-4-4" />
    </svg>
  );
  if (icon === "server") return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="3" width="20" height="4" rx="1" /><rect x="2" y="10" width="20" height="4" rx="1" /><rect x="2" y="17" width="20" height="4" rx="1" />
    </svg>
  );
  if (icon === "publish") return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" />
    </svg>
  );
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2z" />
    </svg>
  );
}

interface PackageRowProps {
  main: number;
  bonus: number;
  extra: number;
  price: string;
  featured?: boolean;
  last?: boolean;
}

function PackageRow({ main, bonus, extra, price, featured = false, last = false }: PackageRowProps) {
  return (
    <div style={{
      display: "flex", alignItems: "center", padding: "14px 20px",
      borderBottom: last ? "none" : "1px solid #2a2a2a",
      cursor: "pointer", transition: "background 0.15s",
    }}
      onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.05)")}
      onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8, width: 108, flexShrink: 0 }}>
        <RobuxIcon size={20} />
        <span style={{ fontWeight: 700, fontSize: 18, color: "#fff", fontVariantNumeric: "tabular-nums" }}>{main.toLocaleString()}</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 4, width: 82, flexShrink: 0 }}>
        <RobuxIcon size={14} opacity={0.4} />
        <span style={{ color: "#6b7280", fontSize: 14, textDecoration: "line-through", fontVariantNumeric: "tabular-nums" }}>{bonus.toLocaleString()}</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
        <span style={{ background: "#252525", color: "#d1d5db", fontSize: 11, fontWeight: 500, padding: "3px 10px", borderRadius: 999, whiteSpace: "nowrap" }}>+{extra.toLocaleString()} more</span>
        {featured && (
          <span style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11, color: "#9ca3af", background: "#252525", borderRadius: 999, padding: "3px 10px", whiteSpace: "nowrap" }}>
            <RobuxIcon size={12} />For you
          </span>
        )}
      </div>
      <div style={{ flex: 1 }} />
      <button style={{
        flexShrink: 0, fontSize: 14, fontWeight: 600, padding: "9px 0", borderRadius: 6,
        width: 128, textAlign: "center", transition: "background 0.15s",
        background: featured ? "#2563eb" : "#252525", color: "#fff",
      }}
        onMouseEnter={e => (e.currentTarget.style.background = featured ? "#1d4ed8" : "#2e2e2e")}
        onMouseLeave={e => (e.currentTarget.style.background = featured ? "#2563eb" : "#252525")}
      >
        {price}
      </button>
    </div>
  );
}

interface KeyEntry {
  key: string;
  label: string;
  lifetime: string;
  createdAt: number;
}

const ADMIN_HEADERS = {
  "Content-Type": "application/json",
  "x-admin-email": "admin@koroshubs.com",
  "x-admin-pass": "admin123",
};

function AdminDashboard({ onClose }: { onClose: () => void }) {
  const [label, setLabel] = useState("");
  const [lifetime, setLifetime] = useState("never");
  const [generating, setGenerating] = useState(false);
  const [keys, setKeys] = useState<KeyEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState<string | null>(null);

  const fetchKeys = async () => {
    try {
      const res = await fetch(`${BASE}api/keys`, { headers: ADMIN_HEADERS });
      const data = await res.json() as { keys: KeyEntry[] };
      setKeys(data.keys || []);
    } catch {
      setKeys([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchKeys(); }, []);

  const generateKey = async () => {
    setGenerating(true);
    try {
      const res = await fetch(`${BASE}api/keys`, {
        method: "POST",
        headers: ADMIN_HEADERS,
        body: JSON.stringify({ label: label || "Unnamed key", lifetime }),
      });
      if (res.ok) {
        setLabel("");
        await fetchKeys();
      }
    } finally {
      setGenerating(false);
    }
  };

  const copyKey = (k: string) => {
    navigator.clipboard.writeText(k).then(() => {
      setCopied(k);
      setTimeout(() => setCopied(null), 1500);
    });
  };

  const deleteKey = async (k: string) => {
    await fetch(`${BASE}api/keys/${encodeURIComponent(k)}`, { method: "DELETE", headers: ADMIN_HEADERS });
    setKeys(prev => prev.filter(e => e.key !== k));
  };

  const lifetimeDurationMs = (l: string): number | null => {
    if (l === "never") return null;
    if (l === "1d") return 24 * 60 * 60 * 1000;
    if (l === "3d") return 3 * 24 * 60 * 60 * 1000;
    if (l === "7d") return 7 * 24 * 60 * 60 * 1000;
    return 0;
  };
  const isExpired = (entry: KeyEntry): boolean => {
    const dur = lifetimeDurationMs(entry.lifetime);
    if (dur === null) return false;
    return Date.now() > entry.createdAt + dur;
  };
  const lifetimeColor = (entry: KeyEntry) => {
    if (isExpired(entry)) return "#ef4444";
    if (entry.lifetime === "never") return "#22c55e";
    if (entry.lifetime === "1d") return "#f59e0b";
    if (entry.lifetime === "3d") return "#3b82f6";
    if (entry.lifetime === "7d") return "#a855f7";
    return "#6b7280";
  };
  const lifetimeLabel = (entry: KeyEntry) => {
    if (isExpired(entry)) return "EXPIRED";
    if (entry.lifetime === "never") return "LIFETIME";
    if (entry.lifetime === "1d") return "1 DAY";
    if (entry.lifetime === "3d") return "3 DAYS";
    if (entry.lifetime === "7d") return "7 DAYS";
    return "UNKNOWN";
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: "#0d0e11" }}>
      <div style={{ padding: "16px 20px", borderBottom: "1px solid #1e2027", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <SettingsIcon size={16} />
          <span style={{ fontWeight: 600, fontSize: 16 }}>Admin Dashboard</span>
        </div>
        <button onClick={onClose} style={{ color: "#6b7280", transition: "color 0.15s" }}
          onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
          onMouseLeave={e => (e.currentTarget.style.color = "#6b7280")}>
          <XIcon size={16} />
        </button>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: 16, maxWidth: 672, margin: "0 auto", width: "100%" }}>
        <span style={{ fontWeight: 600, fontSize: 14, color: "#fff", display: "block", marginBottom: 16 }}>Generate Key</span>

        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 20 }}>
          <div>
            <label style={{ fontSize: 10, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.05em", display: "block", marginBottom: 6 }}>Label (optional)</label>
            <input
              value={label} onChange={e => setLabel(e.target.value)}
              placeholder="e.g. Friend key, VIP key..."
              style={{ width: "100%", background: "#0d0e11", border: "1px solid #2a2d36", borderRadius: 12, padding: "10px 16px", color: "#fff", fontSize: 14, outline: "none" }}
            />
          </div>
          <div>
            <label style={{ fontSize: 10, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.05em", display: "block", marginBottom: 6 }}>Key Lifetime</label>
            <select value={lifetime} onChange={e => setLifetime(e.target.value)}
              style={{ width: "100%", background: "#2563eb", border: "none", borderRadius: 8, padding: "8px 12px", color: "#fff", fontSize: 14, outline: "none" }}>
              <option value="never">Lifetime (never expires)</option>
              <option value="1d">1 Day</option>
              <option value="3d">3 Days</option>
              <option value="7d">7 Days</option>
            </select>
            <span style={{ fontSize: 12, color: "#6b7280", marginTop: 6, display: "block", paddingLeft: 4 }}>
              {lifetime === "never" ? "Key never expires" : lifetime === "1d" ? "Key expires after 1 day" : lifetime === "3d" ? "Key expires after 3 days" : "Key expires after 7 days"}
            </span>
          </div>
          <button onClick={generateKey} disabled={generating}
            style={{ background: "#2563eb", color: "#fff", fontWeight: 600, fontSize: 14, padding: "12px", borderRadius: 12, opacity: generating ? 0.6 : 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, transition: "background 0.15s" }}
            onMouseEnter={e => { if (!generating) (e.currentTarget.style.background = "#1d4ed8"); }}
            onMouseLeave={e => (e.currentTarget.style.background = "#2563eb")}>
            {generating && <div style={{ width: 16, height: 16, border: "2px solid #fff", borderTop: "2px solid transparent", borderRadius: "50%", animation: "spin 1s linear infinite" }} />}
            {generating ? "Generating..." : "Generate Key"}
          </button>
        </div>

        <span style={{ fontWeight: 600, fontSize: 14, color: "#fff", display: "block", marginBottom: 8 }}>User Key Access</span>

        {loading ? (
          <div style={{ padding: 32, textAlign: "center", color: "#6b7280", fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
            <div style={{ width: 16, height: 16, border: "2px solid #4b5563", borderTop: "2px solid #fff", borderRadius: "50%", animation: "spin 1s linear infinite" }} />
            Loading keys...
          </div>
        ) : keys.length === 0 ? (
          <div style={{ padding: 32, textAlign: "center", color: "#6b7280", fontSize: 14 }}>No keys generated yet</div>
        ) : (
          <div style={{ borderRadius: 12, border: "1px solid #1e2027", overflow: "hidden" }}>
            {keys.map((entry, i) => (
              <div key={entry.key} style={{ display: "flex", alignItems: "flex-start", gap: 12, padding: "16px 20px", borderBottom: i < keys.length - 1 ? "1px solid #1e2027" : "none" }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 2 }}>
                    <span style={{ fontFamily: "monospace", fontSize: 12, color: "#fff", letterSpacing: "0.1em" }}>{entry.key}</span>
                    <span style={{ fontSize: 10, fontWeight: 600, padding: "2px 8px", borderRadius: 999, background: `${lifetimeColor(entry)}33`, color: lifetimeColor(entry) }}>{lifetimeLabel(entry)}</span>
                  </div>
                  <span style={{ color: "#6b7280", fontSize: 12, display: "block" }}>{entry.label}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0, marginTop: 4 }}>
                  <button onClick={() => copyKey(entry.key)} title="Copy key"
                    style={{ color: copied === entry.key ? "#22c55e" : "#6b7280", transition: "color 0.15s" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "#e5e7eb")}
                    onMouseLeave={e => (e.currentTarget.style.color = copied === entry.key ? "#22c55e" : "#6b7280")}>
                    {copied === entry.key ? (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg>
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" /></svg>
                    )}
                  </button>
                  <button onClick={() => deleteKey(entry.key)} title="Delete key"
                    style={{ color: "#4b5563", transition: "color 0.15s" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "#ef4444")}
                    onMouseLeave={e => (e.currentTarget.style.color = "#4b5563")}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6m3 0V4a1 1 0 011-1h4a1 1 0 011 1v2" /></svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

function KeyGate({ onSuccess }: { onSuccess: (key: string) => void }) {
  const [keyInput, setKeyInput] = useState("");
  const [error, setError] = useState("");
  const [checking, setChecking] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPass, setAdminPass] = useState("");
  const [adminError, setAdminError] = useState("");

  const checkKey = async () => {
    if (!keyInput.trim()) { setError("Please enter an access key."); return; }
    setChecking(true);
    setError("");
    try {
      const res = await fetch(`${BASE}api/keys/validate/${encodeURIComponent(keyInput.trim().toUpperCase())}`);
      const data = await res.json() as { valid: boolean; reason?: string };
      if (data.valid) {
        onSuccess(keyInput.trim().toUpperCase());
      } else if (data.reason === "expired") {
        setError("This key has expired. Please get a new key.");
      } else {
        setError("Invalid or expired key. Please try again.");
      }
    } catch {
      setError("Could not connect to server. Please try agayin.");
    } finally {
      setChecking(false);
    }
  };

  const handleAdmin = () => {
    if (adminEmail === ADMIN_EMAIL && adminPass === ADMIN_PASS) {
      setShowAdmin(false);
      setAdminError("");
      onSuccess("ADMIN");
    } else {
      setAdminError("Invalid email or password.");
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0d0e11", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 16px" }}>
      <div style={{ width: "100%", maxWidth: 384 }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 32 }}>
          <img src={ROBLOX_LOGO} alt="ROBLOX" style={{ height: 32, objectFit: "contain" }} />
        </div>
        <div style={{ background: "#1a1c22", borderRadius: 16, padding: 24, boxShadow: "0 25px 50px rgba(0,0,0,0.5)", border: "1px solid #2a2d36" }}>
          <h2 style={{ color: "#fff", fontWeight: 700, fontSize: 18, marginBottom: 4, textAlign: "center" }}>Key System</h2>
          <p style={{ color: "#9ca3af", fontSize: 14, textAlign: "center", marginBottom: 20 }}>Enter your access key to continue</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <input
              value={keyInput}
              onChange={e => { setKeyInput(e.target.value); setError(""); }}
              onKeyDown={e => e.key === "Enter" && !checking && checkKey()}
              placeholder="Enter access key (e.g. XXXX-XXXX-XXXX-XXXX)"
              style={{ width: "100%", background: "#0d0e11", border: "1px solid #2a2d36", borderRadius: 12, padding: "12px 16px", color: "#fff", fontSize: 14, outline: "none", fontFamily: "monospace", letterSpacing: "0.1em" }}
              onFocus={e => (e.target.style.borderColor = "#3b82f6")}
              onBlur={e => (e.target.style.borderColor = "#2a2d36")}
            />
            {error && <p style={{ color: "#f87171", fontSize: 12, paddingLeft: 4 }}>{error}</p>}
            <button onClick={checkKey} disabled={checking}
              style={{ width: "100%", background: "#2563eb", color: "#fff", fontWeight: 600, fontSize: 14, padding: "12px", borderRadius: 12, opacity: checking ? 0.6 : 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, transition: "background 0.15s" }}
              onMouseEnter={e => { if (!checking) (e.currentTarget.style.background = "#1d4ed8"); }}
              onMouseLeave={e => (e.currentTarget.style.background = "#2563eb")}>
              {checking && <div style={{ width: 16, height: 16, border: "2px solid #fff", borderTop: "2px solid transparent", borderRadius: "50%", animation: "spin 1s linear infinite" }} />}
              {checking ? "Checking..." : "Apply"}
            </button>
          </div>
          <div style={{ marginTop: 20, paddingTop: 16, borderTop: "1px solid #2a2d36", textAlign: "center" }}>
            <button onClick={() => setShowAdmin(true)}
              style={{ color: "#9ca3af", fontSize: 14, textDecoration: "underline", textUnderlineOffset: 2, transition: "color 0.15s" }}
              onMouseEnter={e => (e.currentTarget.style.color = "#e5e7eb")}
              onMouseLeave={e => (e.currentTarget.style.color = "#9ca3af")}>
              Admin Login
            </button>
          </div>
        </div>
        <p style={{ color: "#4b5563", fontSize: 12, textAlign: "center", marginTop: 20 }}>
          Made by <span style={{ color: "#9ca3af", fontWeight: 500 }}>@Reynald</span> on discord pls hunt ez 
        </p>
      </div>

      {showAdmin && (
        <div style={{ position: "fixed", inset: 0, zIndex: 50, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.7)" }}>
          <div style={{ width: "100%", maxWidth: 384, margin: "0 16px", background: "#1a1c22", borderRadius: 16, padding: 24, border: "1px solid #2a2d36" }}>
            <h3 style={{ color: "#fff", fontWeight: 700, fontSize: 16, marginBottom: 20, textAlign: "center" }}>Admin Login Access</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div>
                <label style={{ color: "#9ca3af", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.05em", display: "block", marginBottom: 6 }}>Admin email</label>
                <input value={adminEmail} onChange={e => setAdminEmail(e.target.value)} placeholder="Email"
                  style={{ width: "100%", background: "#0d0e11", border: "1px solid #2a2d36", borderRadius: 12, padding: "10px 16px", color: "#fff", fontSize: 14, outline: "none" }}
                  onFocus={e => (e.target.style.borderColor = "#3b82f6")}
                  onBlur={e => (e.target.style.borderColor = "#2a2d36")} />
              </div>
              <div>
                <label style={{ color: "#9ca3af", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.05em", display: "block", marginBottom: 6 }}>Admin password</label>
                <input type="password" value={adminPass} onChange={e => setAdminPass(e.target.value)} placeholder="Password"
                  onKeyDown={e => e.key === "Enter" && handleAdmin()}
                  style={{ width: "100%", background: "#0d0e11", border: "1px solid #2a2d36", borderRadius: 12, padding: "10px 16px", color: "#fff", fontSize: 14, outline: "none" }}
                  onFocus={e => (e.target.style.borderColor = "#3b82f6")}
                  onBlur={e => (e.target.style.borderColor = "#2a2d36")} />
              </div>
              {adminError && <p style={{ color: "#f87171", fontSize: 12 }}>{adminError}</p>}
              <button onClick={handleAdmin}
                style={{ width: "100%", background: "#2563eb", color: "#fff", fontWeight: 600, fontSize: 14, padding: "10px", borderRadius: 12, transition: "background 0.15s" }}
                onMouseEnter={e => (e.currentTarget.style.background = "#1d4ed8")}
                onMouseLeave={e => (e.currentTarget.style.background = "#2563eb")}>
                Login
              </button>
              <button onClick={() => { setShowAdmin(false); setAdminError(""); setAdminEmail(""); setAdminPass(""); }}
                style={{ width: "100%", color: "#6b7280", fontSize: 14, padding: "4px", transition: "color 0.15s" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#d1d5db")}
                onMouseLeave={e => (e.currentTarget.style.color = "#6b7280")}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

const FRIENDS = [
  { name: "DontForgetToGod", username: "dontforgettogod", avatar: "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-0D640CB989104D0F91BAD2C6152FE366-Png/48/48/AvatarHeadshot/Png/noFilter", verified: false },
  { name: "ydhdhdhhd980",    username: "ydhdhdhhd980",    avatar: "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-8E0E19FD517F46AD46A8A322377CA89B-Png/48/48/AvatarHeadshot/Png/noFilter", verified: false },
  { name: "Nosniy1_jr",      username: "nosniy1_jr",      avatar: "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-BFC22E2B8764279F1EF134CA796464A5-Png/48/48/AvatarHeadshot/Png/noFilter", verified: false },
];

type RobloxUser = { name: string; username: string; avatar: string; verified: boolean };

// ─── Toast Notification ────────────────────────────────────────────────────

interface ToastData {
  id: number;
  amount: number;
  recipientName: string;
  recipientAvatar: string;
}

const TOAST_STYLES = `
@keyframes toastSlideIn {
  from { transform: translateX(120%); opacity: 0; }
  to   { transform: translateX(0);    opacity: 1; }
}
@keyframes toastSlideOut {
  from { transform: translateX(0);    opacity: 1; }
  to   { transform: translateX(120%); opacity: 0; }
}
.toast-in  { animation: toastSlideIn  0.4s cubic-bezier(0.34,1.56,0.64,1) forwards; }
.toast-out { animation: toastSlideOut 0.3s ease forwards; }
`;

function Toast({ toast, onDismiss }: { toast: ToastData; onDismiss: (id: number) => void }) {
  const [leaving, setLeaving] = useState(false);
  const [avatarErr, setAvatarErr] = useState(false);

  const dismiss = () => {
    setLeaving(true);
    setTimeout(() => onDismiss(toast.id), 320);
  };

  useEffect(() => {
    const t = setTimeout(dismiss, 5000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className={leaving ? "toast-out" : "toast-in"} style={{
      display: "flex", alignItems: "center", gap: 12,
      background: "#1e2027", border: "1px solid #2a2d36",
      borderRadius: 12, padding: "14px 16px",
      boxShadow: "0 8px 32px rgba(0,0,0,0.7)",
      width: 320, pointerEvents: "auto",
    }}>
      {/* Green check */}
      <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#14532d", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ color: "#fff", fontWeight: 700, fontSize: 14, marginBottom: 4 }}>Robux Sent!</div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <RobuxIcon size={14} />
          <span style={{ color: "#fff", fontWeight: 700, fontSize: 14 }}>{toast.amount.toLocaleString()}</span>
          <span style={{ color: "#6b7280", fontSize: 13 }}>→</span>
          {!avatarErr && toast.recipientAvatar ? (
            <img src={toast.recipientAvatar} alt="" onError={() => setAvatarErr(true)}
              style={{ width: 20, height: 20, borderRadius: "50%", objectFit: "cover", flexShrink: 0 }} />
          ) : (
            <div style={{ width: 20, height: 20, borderRadius: "50%", background: "#374151", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 10, fontWeight: 700, flexShrink: 0 }}>
              {toast.recipientName[0]?.toUpperCase()}
            </div>
          )}
          <span style={{ color: "#d1d5db", fontWeight: 600, fontSize: 13, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{toast.recipientName}</span>
        </div>
      </div>

      <button onClick={dismiss}
        style={{ color: "#6b7280", flexShrink: 0, padding: 4, borderRadius: 6, transition: "color 0.15s" }}
        onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
        onMouseLeave={e => (e.currentTarget.style.color = "#6b7280")}>
        <XIcon size={14} />
      </button>
    </div>
  );
}

function ToastContainer({ toasts, onDismiss }: { toasts: ToastData[]; onDismiss: (id: number) => void }) {
  return (
    <>
      <style>{TOAST_STYLES}</style>
        <div style={{
          position: "fixed",
          top: 68,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 9999,
          display: "flex",
          flexDirection: "column",
          gap: 10,
          alignItems: "center",
          pointerEvents: "none",
        }}>
        {toasts.map(t => <Toast key={t.id} toast={t} onDismiss={onDismiss} />)}
      </div>
    </>
  );
}

// ─── Send Robux Modal ───────────────────────────────────────────────────────

function SendRobuxModal({ robuxBalance, onClose, onSend, robloxUser = "" }: { robuxBalance: number; onClose: () => void; onSend: (amount: number, recipient: { name: string; avatar: string }) => void; robloxUser?: string }) {
  const [search, setSearch] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedUser, setSelectedUser] = useState<RobloxUser | null>(null);
  const [amount, setAmount] = useState(0);
  const [step, setStep] = useState<"select" | "amount" | "confirm" | "sending" | "done">("select");
  const [results, setResults] = useState<RobloxUser[]>([]);
  const [searching, setSearching] = useState(false);
  const [pendingTyping, setPendingTyping] = useState(false);
  const [friends, setFriends] = useState<RobloxUser[]>([]);
  const [loadingFriends, setLoadingFriends] = useState(false);
  const searchGenRef = useRef(0);
  const typingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const AMOUNTS = [25, 50, 100, 200];

  // Load real friends from the saved friends list in localStorage
  const loadFriends = () => {
    let usernames: string[] = [];
    try { usernames = JSON.parse(localStorage.getItem("roblox_friends") || "[]"); } catch { /* ignore */ }
    if (usernames.length === 0) {
      setFriends([]);
      setLoadingFriends(false);
      return;
    }
    setLoadingFriends(true);
    fetch("/api/roblox/users/lookup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ usernames }),
    })
      .then(r => r.json() as Promise<{ users: RobloxUser[] }>)
      .then(d => setFriends(d.users ?? []))
      .catch(() => setFriends([]))
      .finally(() => setLoadingFriends(false));
  };

  useEffect(() => {
    loadFriends();
    window.addEventListener("roblox_friends_changed", loadFriends);
    return () => window.removeEventListener("roblox_friends_changed", loadFriends);
  }, []);

  useEffect(() => {
    const q = search.trim();
    if (q.length < 3) {
      setResults([]);
      setSearching(false);
      return;
    }

    const gen = ++searchGenRef.current;
    setSearching(true);

    const doSearch = async (signal: AbortSignal, attempt: number): Promise<void> => {
      try {
        const res = await fetch(`/api/roblox/search?keyword=${encodeURIComponent(q)}`, { signal });
        if (gen !== searchGenRef.current) return;
        const data = await res.json() as { users: { name: string; username: string; avatar: string; verified: boolean }[] };
        if (gen !== searchGenRef.current) return;
        const apiUsers = data.users ?? [];
        const qLower = q.toLowerCase();
        const friendMatches = friends.filter(f =>
          f.username.toLowerCase().includes(qLower) || f.name.toLowerCase().includes(qLower)
        );
        const combined = [
          ...friendMatches,
          ...apiUsers.filter(u => !friendMatches.some(f => f.username.toLowerCase() === u.username.toLowerCase())),
        ];
        if (combined.length === 0 && attempt < 2) {
          await new Promise(r => setTimeout(r, 800));
          if (gen !== searchGenRef.current) return;
          return doSearch(signal, attempt + 1);
        }
        setResults(combined);
        setSearching(false);
      } catch (err) {
        if (gen !== searchGenRef.current) return;
        if ((err as Error).name === "AbortError") return;
        const qLower = q.toLowerCase();
        setResults(friends.filter(f => f.username.toLowerCase().includes(qLower) || f.name.toLowerCase().includes(qLower)));
        setSearching(false);
      }
    };

    const controller = new AbortController();
    const timer = setTimeout(() => { void doSearch(controller.signal, 0); }, 500);
    return () => { clearTimeout(timer); controller.abort(); };
  }, [search, friends]);

  const pickUser = (u: typeof selectedUser) => {
    setSelectedUser(u);
    setSearch("");
    setShowDropdown(false);
    setStep("amount");
  };

  const Avatar = ({ src, name, size = 40 }: { src: string; name: string; size?: number }) => {
    const [err, setErr] = useState(false);
    const initials = (name?.[0] ?? "?").toUpperCase();
    const fallbackEl = (
      <div style={{ width: size, height: size, borderRadius: "50%", background: "#374151", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: size * 0.35, fontWeight: 700, flexShrink: 0 }}>
        {initials}
      </div>
    );
    if (!src || err) return fallbackEl;
    return (
      <img src={src} alt={name} onError={() => setErr(true)}
        style={{ width: size, height: size, borderRadius: "50%", objectFit: "cover", flexShrink: 0, background: "#374151" }} />
    );
  };

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 50, display: "flex", justifyContent: "flex-end" }}>
      <div onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.55)" }} />
      <div style={{
        position: "relative", width: 400, maxWidth: "100vw", height: "100%",
        background: "#1a1b1e", display: "flex", flexDirection: "column",
        boxShadow: "-8px 0 40px rgba(0,0,0,0.7)", borderLeft: "1px solid #2a2d36",
        animation: "slideInRight 0.22s cubic-bezier(0.22,1,0.36,1)",
      }}>

        {/* Header */}
        <div style={{ padding: "14px 12px 14px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid #22252e", flexShrink: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <img src={ROBLOX_PLUS} alt="" style={{ width: 22, height: 22, objectFit: "contain" }} />
            <h2 style={{ color: "#fff", fontWeight: 700, fontSize: 17, margin: 0 }}>Send Robux</h2>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 5, background: "#252830", borderRadius: 8, padding: "5px 10px" }}>
              <RobuxIcon size={14} />
              <span style={{ color: "#fff", fontWeight: 600, fontSize: 14 }}>{robuxBalance.toLocaleString()}</span>
            </div>
            <button onClick={onClose}
              style={{ width: 36, height: 36, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", background: "#2563eb", transition: "background 0.15s", flexShrink: 0 }}
              onMouseEnter={e => (e.currentTarget.style.background = "#1d4ed8")}
              onMouseLeave={e => (e.currentTarget.style.background = "#2563eb")}>
              <XIcon size={14} />
            </button>
          </div>
        </div>

        {/* Content */}
        {step === "done" ? (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 32 }}>
            <div style={{ width: 56, height: 56, background: "#16a34a22", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
            </div>
            <h3 style={{ color: "#fff", fontWeight: 700, fontSize: 20, marginBottom: 6 }}>Robux Sent!</h3>
            <p style={{ color: "#6b7280", fontSize: 14, marginBottom: 24 }}>
              Sent {amount.toLocaleString()} Robux to <span style={{ color: "#d1d5db" }}>{selectedUser?.name}</span>
            </p>
            <button onClick={onClose} style={{ background: "#2563eb", color: "#fff", fontWeight: 600, fontSize: 14, padding: "10px 40px", borderRadius: 12 }}>Done</button>
          </div>
        ) : step === "sending" ? (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 40, height: 40, border: "3px solid #2563eb", borderTop: "3px solid transparent", borderRadius: "50%", animation: "spin 1s linear infinite", marginBottom: 16 }} />
            <p style={{ color: "#fff", fontWeight: 600, fontSize: 16 }}>Sending Robux...</p>
            <p style={{ color: "#6b7280", fontSize: 13 }}>Please wait</p>
          </div>
        ) : step === "confirm" && selectedUser ? (
          <div style={{ flex: 1, overflow: "auto", padding: 24 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, background: "#1e2027", borderRadius: 16, padding: 16, marginBottom: 20 }}>
              <Avatar src={selectedUser.avatar} name={selectedUser.name} size={44} />
              <div>
                <div style={{ color: "#fff", fontWeight: 600, fontSize: 15 }}>{selectedUser.name}</div>
                <div style={{ color: "#6b7280", fontSize: 13 }}>@{selectedUser.username || selectedUser.name}</div>
              </div>
            </div>
            <div style={{ background: "#1e2027", borderRadius: 16, padding: 20, marginBottom: 16, textAlign: "center" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 4 }}>
                <RobuxIcon size={22} />
                <span style={{ color: "#fff", fontWeight: 700, fontSize: 28 }}>{amount.toLocaleString()}</span>
              </div>
              <p style={{ color: "#6b7280", fontSize: 13 }}>Robux are sent within 1–2 days with no fees</p>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => setStep("amount")} style={{ flex: 1, background: "#1e2027", color: "#9ca3af", fontWeight: 600, fontSize: 14, padding: "11px", borderRadius: 12, transition: "background 0.15s" }}
                onMouseEnter={e => (e.currentTarget.style.background = "#252830")}
                onMouseLeave={e => (e.currentTarget.style.background = "#1e2027")}>Back</button>
              <button onClick={() => { setStep("sending"); setTimeout(() => { onSend(amount, { name: selectedUser!.name, avatar: selectedUser!.avatar }); setStep("done"); }, 1500); }}
                style={{ flex: 1, background: "#2563eb", color: "#fff", fontWeight: 600, fontSize: 14, padding: "11px", borderRadius: 12, transition: "background 0.15s" }}
                onMouseEnter={e => (e.currentTarget.style.background = "#1d4ed8")}
                onMouseLeave={e => (e.currentTarget.style.background = "#2563eb")}>Send Robux</button>
            </div>
          </div>
        ) : step === "amount" && selectedUser ? (
          <div style={{ flex: 1, overflow: "auto", padding: "24px 20px 20px" }}>
            {/* User avatar centered */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 24 }}>
              <Avatar src={selectedUser.avatar} name={selectedUser.name} size={80} />
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 10 }}>
                <span style={{ color: "#fff", fontWeight: 600, fontSize: 16 }}>{selectedUser.name}</span>
                {selectedUser.verified && (
                  <img src={VERIFIED_BADGE} alt="Verified" style={{ width: 16, height: 16, objectFit: "contain", flexShrink: 0 }} />
                )}
              </div>
              <div style={{ color: "#6b7280", fontSize: 13, marginTop: 2 }}>@{selectedUser.username}</div>
            </div>

            {/* Big Robux amount input */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 24 }}>
              <RobuxIcon size={28} />
              <input
                type="number"
                min={1}
                placeholder="0"
                value={amount || ""}
                onChange={e => setAmount(Math.max(0, parseInt(e.target.value) || 0))}
                style={{
                  background: "transparent", color: "#fff", fontSize: 30, fontWeight: 700,
                  width: 160, textAlign: "center", outline: "none",
                  border: "none", borderBottom: "2px solid #2a2d36",
                  paddingBottom: 4, fontVariantNumeric: "tabular-nums",
                  appearance: "textfield" as React.CSSProperties["appearance"],
                }}
                onFocus={e => (e.target.style.borderBottomColor = "#3b82f6")}
                onBlur={e => (e.target.style.borderBottomColor = "#2a2d36")}
              />
            </div>

            {/* Quick-pick label */}
            <div style={{ color: "#fff", fontWeight: 600, fontSize: 13, marginBottom: 10 }}>Choose amount</div>

            {/* Quick-pick buttons */}
            <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
              {AMOUNTS.map(a => (
                <button key={a} onClick={() => setAmount(a)}
                  style={{
                    flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 5,
                    padding: "11px 0", borderRadius: 12, fontSize: 13, fontWeight: 600, transition: "all 0.15s",
                    background: amount === a ? "#2a2d36" : "transparent",
                    color: amount === a ? "#fff" : "#9ca3af",
                  }}
                  onMouseEnter={e => { if (amount !== a) e.currentTarget.style.color = "#e5e7eb"; }}
                  onMouseLeave={e => { if (amount !== a) e.currentTarget.style.color = "#9ca3af"; }}>
                  <RobuxIcon size={14} opacity={amount === a ? 1 : 0.6} />
                  <span>{a}</span>
                </button>
              ))}
            </div>

            {/* Next button */}
            <button onClick={() => amount && setStep("confirm")} disabled={!amount}
              style={{ width: "100%", background: "#4752f5", color: "#fff", fontWeight: 700, fontSize: 15, padding: "13px", borderRadius: 12, opacity: !amount ? 0.5 : 1, transition: "background 0.15s" }}
              onMouseEnter={e => { if (amount) (e.currentTarget.style.background = "#5560ff"); }}
              onMouseLeave={e => (e.currentTarget.style.background = "#4752f5")}>
              Next
            </button>
            <p style={{ textAlign: "center", color: "#6b7280", fontSize: 12, marginTop: 10 }}>Robux are sent within 1-2 days with no fees</p>
          </div>
        ) : (
          /* Select user step */
          <div style={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column" }}>
            {/* Sticky search */}
            <div style={{ position: "sticky", top: 0, zIndex: 5, background: "#17181c", padding: "16px 24px 0" }}>
              <div style={{ position: "relative" }}>
                <div style={{ display: "flex", alignItems: "center", background: "#1e2027", border: "1px solid #2a2d36", borderRadius: 12, padding: "0 14px", height: 44, gap: 10 }}>
                  <SearchIcon />
                  <input
                    type="search"
                    placeholder="Search by username"
                    value={search}
                    onChange={e => {
                      setSearch(e.target.value);
                      setShowDropdown(true);
                      setPendingTyping(true);
                      if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
                      typingTimerRef.current = setTimeout(() => setPendingTyping(false), 500);
                    }}
                    onFocus={() => search && setShowDropdown(true)}
                    style={{ flex: 1, background: "none", border: "none", outline: "none", color: "#fff", fontSize: 15 }}
                  />
                </div>
                {/* Dropdown */}
                {showDropdown && search.trim().length >= 1 && (
                  <div style={{ position: "absolute", top: "calc(100% + 6px)", left: 0, right: 0, background: "#252830", borderRadius: 16, boxShadow: "0 4px 16px rgba(0,0,0,0.4)", overflow: "hidden", zIndex: 10 }}>
                    {search.trim().length < 3 ? (
                      <div style={{ padding: "14px", color: "#6b7280", fontSize: 14, textAlign: "center" }}>Type at least 3 characters to search</div>
                    ) : (searching || pendingTyping) ? (
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "14px", color: "#6b7280", fontSize: 14 }}>
                        <div style={{ width: 16, height: 16, border: "2px solid #4b5563", borderTop: "2px solid #3b82f6", borderRadius: "50%", animation: "spin 0.7s linear infinite", flexShrink: 0 }} />
                        Searching...
                      </div>
                    ) : results.length === 0 ? (
                      <div style={{ padding: "14px", color: "#6b7280", fontSize: 14, textAlign: "center" }}>No users found</div>
                    ) : (
                      results.map(u => (
                        <div key={u.username || u.name} onClick={e => { e.stopPropagation(); pickUser(u); }}
                          style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", cursor: "pointer", transition: "background 0.12s" }}
                          onMouseEnter={e => (e.currentTarget.style.background = "#2e3140")}
                          onMouseLeave={e => (e.currentTarget.style.background = "transparent")}>
                          <Avatar src={u.avatar} name={u.name || u.username} size={36} />
                          <div>
                            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                              <span style={{ color: "#fff", fontWeight: 500, fontSize: 14 }}>{u.name || u.username}</span>
                              {u.verified && (
                                <img src={VERIFIED_BADGE} alt="Verified" style={{ width: 13, height: 13, objectFit: "contain", flexShrink: 0 }} />
                              )}
                            </div>
                            <div style={{ color: "#6b7280", fontSize: 12 }}>@{u.username || u.name}</div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
              <h2 style={{ color: "#fff", fontWeight: 700, fontSize: 18, margin: "16px 0 8px" }}>
                My friends {loadingFriends ? "" : `(${friends.length})`}
              </h2>
            </div>

            {/* Friends list */}
            <div style={{ flex: 1, overflowY: "auto", padding: "0 24px 24px" }}
              onClick={() => setShowDropdown(false)}>
              {loadingFriends ? (
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "24px 0", color: "#6b7280", fontSize: 14 }}>
                  <div style={{ width: 18, height: 18, border: "2px solid #4b5563", borderTop: "2px solid #3b82f6", borderRadius: "50%", animation: "spin 0.7s linear infinite", flexShrink: 0 }} />
                  Loading friends...
                </div>
              ) : friends.length === 0 ? (
                <div style={{ color: "#6b7280", fontSize: 14, textAlign: "center", padding: "24px 0" }}>No friends found</div>
              ) : (
                friends.map(f => (
                  <div key={f.username || f.name} onClick={() => pickUser(f)}
                    style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px", borderRadius: 12, cursor: "pointer", transition: "background 0.12s" }}
                    onMouseEnter={e => (e.currentTarget.style.background = "#1e2027")}
                    onMouseLeave={e => (e.currentTarget.style.background = "transparent")}>
                    <Avatar src={f.avatar} name={f.name} size={40} />
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                        <span style={{ color: "#fff", fontWeight: 500, fontSize: 15 }}>{f.name}</span>
                        {f.verified && (
                          <img src={VERIFIED_BADGE} alt="Verified" style={{ width: 14, height: 14, objectFit: "contain", flexShrink: 0 }} />
                        )}
                      </div>
                      <div style={{ color: "#6b7280", fontSize: 12 }}>@{f.username}</div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes slideInRight { from { transform: translateX(100%); } to { transform: translateX(0); } }
      `}</style>
    </div>
  );
}

function SettingsPanel({ onClose, accessKey, onLogout }: { onClose: () => void; accessKey: string; onLogout: () => void }) {
  const [robloxUser, setRobloxUser] = useState(() => localStorage.getItem("roblox_user") || "");
  const [inputUser, setInputUser] = useState("");
  const [avatarUrlInput, setAvatarUrlInput] = useState(() => localStorage.getItem("roblox_avatar_url") || "");
  const [balanceInput, setBalanceInput] = useState(() => localStorage.getItem("robux_balance") || "10000");
  const [switching, setSwitching] = useState(false);
  const [friendInput, setFriendInput] = useState("");
  const [friendUsernames, setFriendUsernames] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem("roblox_friends") || "[]"); } catch { return []; }
  });
  const [addingFriend, setAddingFriend] = useState(false);
  const [friendError, setFriendError] = useState("");

  const saveFriends = (list: string[]) => {
    setFriendUsernames(list);
    localStorage.setItem("roblox_friends", JSON.stringify(list));
    window.dispatchEvent(new Event("roblox_friends_changed"));
  };

  const addFriend = async () => {
    const name = friendInput.trim();
    if (!name) return;
    if (friendUsernames.map(u => u.toLowerCase()).includes(name.toLowerCase())) {
      setFriendError("Already added");
      return;
    }
    setAddingFriend(true);
    setFriendError("");
    try {
      const res = await fetch("/api/roblox/users/lookup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ usernames: [name] }),
      });
      const data = await res.json() as { users: { username: string }[] };
      if (!data.users || data.users.length === 0) {
        setFriendError("User not found");
      } else {
        saveFriends([...friendUsernames, data.users[0].username]);
        setFriendInput("");
      }
    } catch {
      setFriendError("Failed to look up user");
    } finally {
      setAddingFriend(false);
    }
  };

  const removeFriend = (username: string) => saveFriends(friendUsernames.filter(u => u !== username));

  const switchUser = () => {
    if (!inputUser.trim()) return;
    setSwitching(true);
    setTimeout(() => {
      setRobloxUser(inputUser.trim());
      localStorage.setItem("roblox_user", inputUser.trim());
      setInputUser("");
      setSwitching(false);
      window.dispatchEvent(new Event("roblox_user_changed"));
    }, 500);
  };

  const saveAvatarUrl = () => {
    if (avatarUrlInput.trim()) {
      localStorage.setItem("roblox_avatar_url", avatarUrlInput.trim());
    } else {
      localStorage.removeItem("roblox_avatar_url");
    }
    window.dispatchEvent(new Event("roblox_user_changed"));
  };

  const saveBalance = () => {
    localStorage.setItem("robux_balance", balanceInput);
    window.dispatchEvent(new Event("robux_balance_changed"));
    onClose();
  };

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 40, display: "flex", justifyContent: "flex-end" }}>
      <div onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.4)" }} />
      <div style={{ position: "relative", width: 320, background: "#0d0e11", height: "100%", overflowY: "auto", borderLeft: "1px solid #1e2027", boxShadow: "-8px 0 24px rgba(0,0,0,0.5)" }}>
        <div style={{ padding: "20px", borderBottom: "1px solid #1e2027", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <SettingsIcon size={16} />
            <span style={{ fontWeight: 600, fontSize: 16 }}>Settings</span>
          </div>
          <button onClick={onClose} style={{ color: "#6b7280" }}><XIcon size={16} /></button>
        </div>

        <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 20 }}>
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", color: "#9ca3af", textTransform: "uppercase", marginBottom: 8 }}>Roblox Login</div>
            {robloxUser && (
              <div style={{ display: "flex", alignItems: "center", gap: 12, background: "#2a2d36", borderRadius: 12, padding: 12, marginBottom: 8 }}>
                <UserAvatar username={robloxUser} avatarUrl={avatarUrlInput || undefined} size={36} />
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <span style={{ color: "#fff", fontSize: 14, fontWeight: 600 }}>{robloxUser}</span>
                  </div>
                  <span style={{ color: "#9ca3af", fontSize: 12 }}>@{robloxUser.toLowerCase()}</span>
                </div>
              </div>
            )}
            <div style={{ display: "flex", gap: 8 }}>
              <input value={inputUser} onChange={e => setInputUser(e.target.value)} onKeyDown={e => e.key === "Enter" && switchUser()}
                placeholder="Enter Roblox username"
                style={{ flex: 1, background: "#2a2d36", border: "1px solid #3a3d46", borderRadius: 8, padding: "8px 12px", color: "#fff", fontSize: 14, outline: "none" }}
                onFocus={e => (e.target.style.borderColor = "#3b82f6")}
                onBlur={e => (e.target.style.borderColor = "#3a3d46")} />
              <button onClick={switchUser} disabled={switching}
                style={{ background: "#2563eb", color: "#fff", fontSize: 14, fontWeight: 600, padding: "8px 16px", borderRadius: 8, opacity: switching ? 0.6 : 1 }}>
                {switching ? "..." : "Switch"}
              </button>
            </div>
            {robloxUser && (
              <button onClick={() => { setRobloxUser(""); localStorage.removeItem("roblox_user"); window.dispatchEvent(new Event("roblox_user_changed")); }}
                style={{ color: "#9ca3af", fontSize: 12, marginTop: 4, transition: "color 0.15s" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#e5e7eb")}
                onMouseLeave={e => (e.currentTarget.style.color = "#9ca3af")}>
                Log out {robloxUser}
              </button>
            )}
          </div>

          <div>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", color: "#9ca3af", textTransform: "uppercase", marginBottom: 8 }}>Avatar URL</div>
            <div style={{ display: "flex", gap: 8 }}>
              <input value={avatarUrlInput} onChange={e => setAvatarUrlInput(e.target.value)}
                placeholder="Paste Roblox headshot CDN URL"
                style={{ flex: 1, background: "#2a2d36", border: "1px solid #3a3d46", borderRadius: 8, padding: "8px 12px", color: "#fff", fontSize: 13, outline: "none" }}
                onFocus={e => (e.target.style.borderColor = "#3b82f6")}
                onBlur={e => (e.target.style.borderColor = "#3a3d46")} />
              <button onClick={saveAvatarUrl} style={{ background: "#3a3d46", color: "#fff", fontSize: 14, fontWeight: 600, padding: "8px 16px", borderRadius: 8, transition: "background 0.15s", flexShrink: 0 }}
                onMouseEnter={e => (e.currentTarget.style.background = "#4a4d56")}
                onMouseLeave={e => (e.currentTarget.style.background = "#3a3d46")}>Save</button>
            </div>
            <p style={{ color: "#6b7280", fontSize: 11, marginTop: 6 }}>Copy your headshot URL from Roblox (right-click your avatar image → copy image address)</p>
          </div>

          <div>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", color: "#9ca3af", textTransform: "uppercase", marginBottom: 8 }}>Friends List</div>
            <p style={{ color: "#6b7280", fontSize: 11, marginBottom: 8 }}>Add Roblox usernames — they'll appear in the Send Robux friends list with real avatars.</p>
            <div style={{ display: "flex", gap: 8, marginBottom: 6 }}>
              <input value={friendInput} onChange={e => { setFriendInput(e.target.value); setFriendError(""); }}
                onKeyDown={e => e.key === "Enter" && addFriend()}
                placeholder="Enter Roblox username"
                style={{ flex: 1, background: "#2a2d36", border: `1px solid ${friendError ? "#ef4444" : "#3a3d46"}`, borderRadius: 8, padding: "8px 12px", color: "#fff", fontSize: 13, outline: "none" }}
                onFocus={e => (e.target.style.borderColor = friendError ? "#ef4444" : "#3b82f6")}
                onBlur={e => (e.target.style.borderColor = friendError ? "#ef4444" : "#3a3d46")} />
              <button onClick={addFriend} disabled={addingFriend}
                style={{ background: "#2563eb", color: "#fff", fontSize: 13, fontWeight: 600, padding: "8px 14px", borderRadius: 8, opacity: addingFriend ? 0.6 : 1, flexShrink: 0 }}>
                {addingFriend ? "..." : "Add"}
              </button>
            </div>
            {friendError && <p style={{ color: "#ef4444", fontSize: 11, marginBottom: 6 }}>{friendError}</p>}
            {friendUsernames.length > 0 && (
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                {friendUsernames.map(u => (
                  <div key={u} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "#2a2d36", borderRadius: 8, padding: "7px 10px" }}>
                    <span style={{ color: "#e5e7eb", fontSize: 13 }}>@{u}</span>
                    <button onClick={() => removeFriend(u)} style={{ color: "#6b7280", fontSize: 12, transition: "color 0.15s" }}
                      onMouseEnter={e => (e.currentTarget.style.color = "#ef4444")}
                      onMouseLeave={e => (e.currentTarget.style.color = "#6b7280")}>Remove</button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", color: "#9ca3af", textTransform: "uppercase", marginBottom: 8 }}>Robux Balance</div>
            <div style={{ display: "flex", gap: 8 }}>
              <input type="number" value={balanceInput} onChange={e => setBalanceInput(e.target.value)}
                style={{ flex: 1, background: "#2a2d36", border: "1px solid #3a3d46", borderRadius: 8, padding: "8px 12px", color: "#fff", fontSize: 14, outline: "none" }}
                onFocus={e => (e.target.style.borderColor = "#3b82f6")}
                onBlur={e => (e.target.style.borderColor = "#3a3d46")} />
              <button onClick={saveBalance} style={{ background: "#3a3d46", color: "#fff", fontSize: 14, fontWeight: 600, padding: "8px 16px", borderRadius: 8, transition: "background 0.15s" }}
                onMouseEnter={e => (e.currentTarget.style.background = "#4a4d56")}
                onMouseLeave={e => (e.currentTarget.style.background = "#3a3d46")}>Save</button>
            </div>
          </div>

          <div>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", color: "#9ca3af", textTransform: "uppercase", marginBottom: 8 }}>Access Key</div>
            <div style={{ background: "#2a2d36", border: "1px solid #3a3d46", borderRadius: 8, padding: "8px 12px", marginBottom: 8 }}>
              <span style={{ fontFamily: "monospace", fontSize: 14, color: "#22c55e", letterSpacing: "0.1em" }}>{accessKey || "—"}</span>
            </div>
            <button onClick={onLogout} style={{ color: "#ef4444", fontSize: 12, transition: "color 0.15s" }}
              onMouseEnter={e => (e.currentTarget.style.color = "#fca5a5")}
              onMouseLeave={e => (e.currentTarget.style.color = "#ef4444")}>
              Log out & return to key gate
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SidebarIcon({ children }: { children: React.ReactNode }) {
  return (
    <span style={{ width: 40, height: 40, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
      {children}
    </span>
  );
}

function SidebarNavItem({
  label, icon, badge, active = false, onClick,
}: {
  label: string;
  icon: React.ReactNode;
  badge?: number;
  active?: boolean;
  onClick?: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <li>
      <button onClick={onClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          width: "100%", display: "flex", alignItems: "center", gap: 8,
          padding: "2px 6px 2px 4px", borderRadius: 8, cursor: "pointer",
          background: hovered ? "rgba(255,255,255,0.06)" : "transparent",
          transition: "background 0.12s", textAlign: "left",
        }}>
        <SidebarIcon>{icon}</SidebarIcon>
        <span style={{ flex: 1, color: "#fff", fontSize: 14, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{label}</span>
        {badge != null && (
          <span style={{ background: "#fff", color: "#000", fontSize: 11, fontWeight: 700, borderRadius: 999, padding: "1px 7px", lineHeight: 1.6 }}>{badge}</span>
        )}
      </button>
    </li>
  );
}

function UserAvatar({ username, avatarUrl, size = 32, radius = "50%" }: { username: string; avatarUrl?: string; size?: number; radius?: string }) {
  const letter = username ? username[0].toUpperCase() : "?";
  const [imgError, setImgError] = useState(false);
  useEffect(() => { setImgError(false); }, [avatarUrl]);
  if (avatarUrl && !imgError) {
    return (
      <img src={avatarUrl} alt={username} onError={() => setImgError(true)}
        style={{ width: size, height: size, borderRadius: radius, objectFit: "cover", flexShrink: 0, background: "#374151" }} />
    );
  }
  return (
    <div style={{
      width: size, height: size, borderRadius: radius,
      background: "#374151", flexShrink: 0,
      display: "flex", alignItems: "center", justifyContent: "center",
      color: "#fff", fontSize: Math.round(size * 0.42), fontWeight: 700,
      userSelect: "none",
    }}>
      {letter}
    </div>
  );
}

function LeftSidebar({ robloxUser, robloxAvatarUrl: robloxAvatarUrlProp, onOpenSendRobux }: { robloxUser: string; robloxAvatarUrl?: string; onOpenSendRobux: () => void }) {
  const user = robloxUser || "Guest";
  const [avatarUrl, setAvatarUrl] = useState(() => localStorage.getItem("roblox_avatar_url") || robloxAvatarUrlProp || "");
  useEffect(() => {
    const handler = () => setAvatarUrl(localStorage.getItem("roblox_avatar_url") || "");
    window.addEventListener("roblox_user_changed", handler);
    return () => window.removeEventListener("roblox_user_changed", handler);
  }, []);

  return (
    <aside style={{
      width: 288, flexShrink: 0, height: "100%", overflowY: "auto", overflowX: "hidden",
      background: "#0d0e11", borderRight: "1px solid #1e2028",
      display: "flex", flexDirection: "column",
    }}>
      <div style={{ padding: "16px 16px 12px", display: "flex", flexDirection: "column", gap: 16 }}>
        <nav>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 2 }}>
            {/* User profile row */}
            <li style={{ marginBottom: 6 }}>
              <button
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "2px 6px 2px 4px",
                  borderRadius: 8,
                  transition: "background 0.12s"
                }}
                onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.06)")}
                onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
              >
                <SidebarIcon>
                  <UserAvatar
                    username={user}
                    avatarUrl={avatarUrl || undefined}
                    size={32}
                  />
                </SidebarIcon>

                {/* USERNAME + VERIFIED */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 4,
                    flex: 1,
                    overflow: "hidden"
                  }}
                >
                  <span
                    style={{
                      color: "#fff",
                      fontSize: 14,
                      fontWeight: 600,
                      textAlign: "left",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap"
                    }}
                  >
                    {user}
                  </span>

                  {/* ROBLOX VERIFIED BADGE */}
                  <img
                    className="verified-badge-icon-player-search-rendered"
                    src="data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 28 28' fill='none'%3E%3Cg clip-path='url(%23clip0_8_46)'%3E%3Crect x='5.88818' width='22.89' height='22.89' transform='rotate(15 5.88818 0)' fill='%230066FF'/%3E%3Cpath fill-rule='evenodd' clip-rule='evenodd' d='M20.543 8.7508L20.549 8.7568C21.15 9.3578 21.15 10.3318 20.549 10.9328L11.817 19.6648L7.45 15.2968C6.85 14.6958 6.85 13.7218 7.45 13.1218L7.457 13.1148C8.058 12.5138 9.031 12.5138 9.633 13.1148L11.817 15.2998L18.367 8.7508C18.968 8.1498 19.942 8.1498 20.543 8.7508Z' fill='white'/%3E%3C/g%3E%3Cdefs%3E%3CclipPath id='clip0_8_46'%3E%3Crect width='28' height='28' fill='white'/%3E%3C/clipPath%3E%3C/defs%3E%3C/svg%3E"
                    alt="Verified Badge"
                    title="Verified Badge"
                    style={{
                      width: 16,
                      height: 16,
                      flexShrink: 0
                    }}
                  />
                </div>
              </button>
            </li>

            <SidebarNavItem label="Home" icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
            } />
            <SidebarNavItem label="Profile" icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            } />
            <SidebarNavItem label="Roblox Plus" icon={
              <img src={ROBLOX_PLUS} alt="" style={{ width: 20, height: 20, objectFit: "contain" }} />
            } />
            <SidebarNavItem label="Messages" badge={3} icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>
            } />
            <SidebarNavItem label="Friends" badge={8} icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>
            } />
            <SidebarNavItem label="Avatar" icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="5" r="3"/><path d="M12 8v13M9 21h6M8 12l-3 5M16 12l3 5"/></svg>
            } />
            <SidebarNavItem label="Inventory" icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10h16M4 10V6a2 2 0 012-2h12a2 2 0 012 2v4M4 10l1 10h14l1-10M9 14h6"/></svg>
            } />
            <SidebarNavItem label="Trade" icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M7 16V4m0 0L3 8m4-4l4 4M17 8v12m0 0l4-4m-4 4l-4-4"/></svg>
            } />
            <SidebarNavItem label="Transactions" icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>
            } />
            <SidebarNavItem label="Redeem" icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 12v6a2 2 0 01-2 2H6a2 2 0 01-2-2v-6"/><path d="M2 7h20v5H2z"/><path d="M12 22V7M12 7H7.5a2.5 2.5 0 010-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 000-5C13 2 12 7 12 7z"/></svg>
            } />
            <SidebarNavItem label="Communities" icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="7" r="3"/><circle cx="15" cy="7" r="3"/><path d="M1 21v-1a7 7 0 0111-5.74M23 21v-1a7 7 0 00-7-6.93"/></svg>
            } />
            <SidebarNavItem label="Blog" icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
            } />
            <SidebarNavItem label="Official Store" icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l1-6h16l1 6"/><path d="M3 9a3 3 0 006 0 3 3 0 006 0 3 3 0 006 0"/><path d="M5 21h14a2 2 0 002-2v-8"/><path d="M5 21a2 2 0 01-2-2v-8"/></svg>
            } />
            <SidebarNavItem label="Buy Gift Cards" icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-4 0v2M8 7V5a2 2 0 00-4 0v2"/><line x1="12" y1="12" x2="12" y2="17"/><line x1="9.5" y1="14.5" x2="14.5" y2="14.5"/></svg>
            } />

            {/* Roblox Plus promo card */}
            <li style={{ marginTop: 8 }}>
              <div style={{ background: "#1a1c22", border: "1px solid #2a2d36", borderRadius: 12, padding: "14px 14px 12px", display: "flex", flexDirection: "column", gap: 8 }}>
                <img src={ROBLOX_PLUS} alt="" style={{ width: 18, height: 18, objectFit: "contain" }} />
                <span style={{ color: "#d1d5db", fontSize: 13, lineHeight: 1.4 }}>More fun for less Robux. Subscribe to Roblox Plus.</span>
                <span style={{ color: "#fff", fontSize: 13, textDecoration: "underline", cursor: "pointer" }}>Subscribe</span>
              </div>
            </li>

          </ul>
        </nav>
      </div>
    </aside>
  );
}

// ─── Chat Bar ──────────────────────────────────────────────────────────────

interface ChatFriend {
  id: string;
  username: string;
  displayName: string;
  avatarUrl?: string;
}

interface ChatMessage {
  id: string;
  text: string;
  fromMe: boolean;
  ts: number;
}

interface ChatWindow {
  friend: ChatFriend;
  messages: ChatMessage[];
  minimized: boolean;
  input: string;
}

function ChatBar({ robloxUser, robloxAvatarUrl }: { robloxUser: string; robloxAvatarUrl?: string }) {
  const [collapsed, setCollapsed] = useState(false);
  const [searchVal, setSearchVal] = useState("");
  const [friends, setFriends] = useState<ChatFriend[]>([]);
  const [windows, setWindows] = useState<ChatWindow[]>([]);

  useEffect(() => {
    const load = () => {
      try {
        const raw: string[] = JSON.parse(localStorage.getItem("roblox_friends") || "[]");
        if (raw.length === 0) { setFriends([]); return; }
        setFriends(raw.map(u => ({ id: u, username: u, displayName: u, avatarUrl: undefined })));
        fetch("/api/roblox/users/lookup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ usernames: raw }),
        })
          .then(r => r.json() as Promise<{ users: { username: string; name: string; avatar: string }[] }>)
          .then(d => {
            setFriends(raw.map(u => {
              const found = d.users.find(x => x.username.toLowerCase() === u.toLowerCase());
              return { id: u, username: u, displayName: found?.name || u, avatarUrl: found?.avatar || undefined };
            }));
          })
          .catch(() => {});
      } catch { setFriends([]); }
    };
    load();
    window.addEventListener("roblox_friends_changed", load);
    return () => window.removeEventListener("roblox_friends_changed", load);
  }, []);

  const openChat = (friend: ChatFriend) => {
    setWindows(prev => {
      const existing = prev.find(w => w.friend.id === friend.id);
      if (existing) {
        return prev.map(w => w.friend.id === friend.id ? { ...w, minimized: false } : w);
      }
      return [...prev, { friend, messages: [], minimized: false, input: "" }];
    });
  };

  const closeWindow = (friendId: string) => {
    setWindows(prev => prev.filter(w => w.friend.id !== friendId));
  };

  const toggleWindow = (friendId: string) => {
    setWindows(prev => prev.map(w => w.friend.id === friendId ? { ...w, minimized: !w.minimized } : w));
  };

  const sendMessage = (friendId: string, text: string) => {
    if (!text.trim()) return;
    setWindows(prev => prev.map(w => {
      if (w.friend.id !== friendId) return w;
      const msg: ChatMessage = { id: String(Date.now()), text: text.trim(), fromMe: true, ts: Date.now() };
      return { ...w, messages: [...w.messages, msg], input: "" };
    }));
  };

  const updateInput = (friendId: string, val: string) => {
    setWindows(prev => prev.map(w => w.friend.id === friendId ? { ...w, input: val } : w));
  };

  const visible = friends.filter(f =>
    !searchVal || f.username.toLowerCase().includes(searchVal.toLowerCase())
  );

  const chatBarWidth = 228;
  const windowWidth = 228;
  const windowGap = 4;

  return (
    <div style={{ position: "fixed", bottom: 0, right: 0, zIndex: 50, display: "flex", alignItems: "flex-end", gap: windowGap }}>

      {/* Open chat windows (stacked left of chat bar) */}
      {windows.map((w) => (
        <div key={w.friend.id} style={{
          width: windowWidth, background: "#1e1e1e", border: "1px solid #2a2a2a",
          borderRadius: "8px 8px 0 0", display: "flex", flexDirection: "column",
          boxShadow: "0 -2px 16px rgba(0,0,0,0.5)", overflow: "hidden",
          height: w.minimized ? 36 : 320,
          transition: "height 0.2s ease",
        }}>
          {/* Window header */}
          <div style={{
            display: "flex", alignItems: "center", gap: 8, padding: "0 8px", height: 36,
            background: "#252525", borderBottom: w.minimized ? "none" : "1px solid #2a2a2a",
            flexShrink: 0, cursor: "pointer",
          }} onClick={() => toggleWindow(w.friend.id)}>
            <UserAvatar username={w.friend.username} avatarUrl={w.friend.avatarUrl} size={22} />
            <span style={{ flex: 1, color: "#fff", fontSize: 13, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {w.friend.displayName || w.friend.username}
            </span>
            <button onClick={e => { e.stopPropagation(); closeWindow(w.friend.id); }}
              style={{ color: "#6b7280", display: "flex", padding: 2, borderRadius: 4, transition: "color 0.15s" }}
              onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
              onMouseLeave={e => (e.currentTarget.style.color = "#6b7280")}>
              <XIcon size={14} />
            </button>
          </div>

          {!w.minimized && (
            <>
              {/* Messages */}
              <div style={{ flex: 1, overflowY: "auto", padding: "8px 10px", display: "flex", flexDirection: "column", gap: 6 }}>
                {w.messages.length === 0 ? (
                  <div style={{ textAlign: "center", marginTop: 32 }}>
                    <UserAvatar username={w.friend.username} avatarUrl={w.friend.avatarUrl} size={44} />
                    <p style={{ color: "#6b7280", fontSize: 12, marginTop: 8 }}>Say hi to {w.friend.displayName || w.friend.username}!</p>
                  </div>
                ) : w.messages.map(m => (
                  <div key={m.id} style={{ display: "flex", justifyContent: m.fromMe ? "flex-end" : "flex-start" }}>
                    <span style={{
                      maxWidth: "75%", padding: "6px 10px", borderRadius: m.fromMe ? "14px 14px 4px 14px" : "14px 14px 14px 4px",
                      background: m.fromMe ? "#2563eb" : "#2a2a2a",
                      color: "#fff", fontSize: 13, lineHeight: 1.4, wordBreak: "break-word",
                    }}>{m.text}</span>
                  </div>
                ))}
              </div>

              {/* Input */}
              <div style={{ padding: "6px 8px", borderTop: "1px solid #2a2a2a", flexShrink: 0, display: "flex", gap: 6 }}>
                <input
                  value={w.input}
                  onChange={e => updateInput(w.friend.id, e.target.value)}
                  onKeyDown={e => { if (e.key === "Enter") sendMessage(w.friend.id, w.input); }}
                  placeholder="Send a message..."
                  style={{
                    flex: 1, background: "#2a2a2a", border: "1px solid #3a3a3a", borderRadius: 6,
                    color: "#fff", fontSize: 12, padding: "5px 8px", outline: "none",
                  }}
                />
                <button onClick={() => sendMessage(w.friend.id, w.input)}
                  style={{ background: "#2563eb", color: "#fff", borderRadius: 6, padding: "0 10px", fontSize: 12, fontWeight: 600, transition: "background 0.15s" }}
                  onMouseEnter={e => (e.currentTarget.style.background = "#1d4ed8")}
                  onMouseLeave={e => (e.currentTarget.style.background = "#2563eb")}>
                  <SendIcon size={12} />
                </button>
              </div>
            </>
          )}
        </div>
      ))}

      {/* Main chat bar */}
      <div style={{
        width: chatBarWidth, background: "#1e1e1e", border: "1px solid #2a2a2a",
        borderRadius: "8px 8px 0 0", display: "flex", flexDirection: "column",
        boxShadow: "0 -2px 16px rgba(0,0,0,0.5)", overflow: "hidden",
        height: collapsed ? 36 : 340,
        transition: "height 0.2s ease",
      }}>

        {/* Header */}
        <div style={{
          display: "flex", alignItems: "center", padding: "0 10px", height: 36,
          background: "#252525", borderBottom: collapsed ? "none" : "1px solid #2a2a2a",
          flexShrink: 0, cursor: "pointer",
        }} onClick={() => setCollapsed(c => !c)}>
          <span style={{ flex: 1, color: "#fff", fontSize: 14, fontWeight: 700, letterSpacing: "0.01em" }}>Chat</span>
          {/* New group chat icon */}
          <button onClick={e => e.stopPropagation()} title="New Group"
            style={{ color: "#6b7280", display: "flex", padding: 4, borderRadius: 4, transition: "color 0.15s", marginRight: 2 }}
            onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
            onMouseLeave={e => (e.currentTarget.style.color = "#6b7280")}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
            </svg>
          </button>
          {/* Collapse chevron */}
          <span style={{ color: "#6b7280", display: "flex", transition: "transform 0.2s", transform: collapsed ? "rotate(0deg)" : "rotate(180deg)" }}>
            <ChevronDownIcon size={14} />
          </span>
        </div>

        {!collapsed && (
          <>
            {/* Search */}
            <div style={{ padding: "8px 10px", flexShrink: 0 }}>
              <div style={{ display: "flex", alignItems: "center", background: "#2a2a2a", border: "1px solid #3a3a3a", borderRadius: 6, padding: "5px 9px", gap: 7 }}>
                <span style={{ color: "#6b7280", display: "flex" }}><SearchIcon /></span>
                <input
                  value={searchVal}
                  onChange={e => setSearchVal(e.target.value)}
                  placeholder="Search"
                  style={{ flex: 1, background: "none", border: "none", outline: "none", color: "#fff", fontSize: 13 }}
                />
              </div>
            </div>

            {/* Friends list */}
            <div style={{ flex: 1, overflowY: "auto" }}>
              {visible.length === 0 ? (
                <div style={{ padding: "20px 12px", textAlign: "center" }}>
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4b5563" strokeWidth="1.5" style={{ margin: "0 auto 8px" }}>
                    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/>
                    <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
                  </svg>
                  <p style={{ color: "#6b7280", fontSize: 12, lineHeight: 1.4 }}>
                    {searchVal ? "No friends found." : "Add friends in Settings to start chatting."}
                  </p>
                </div>
              ) : visible.map(friend => (
                <button key={friend.id} onClick={() => openChat(friend)}
                  style={{
                    width: "100%", display: "flex", alignItems: "center", gap: 10,
                    padding: "7px 12px", transition: "background 0.15s", textAlign: "left",
                  }}
                  onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.06)")}
                  onMouseLeave={e => (e.currentTarget.style.background = "transparent")}>
                  <div style={{ position: "relative", flexShrink: 0 }}>
                    <UserAvatar username={friend.username} avatarUrl={friend.avatarUrl} size={32} />
                    {/* Online dot */}
                    <span style={{
                      position: "absolute", bottom: 0, right: 0,
                      width: 9, height: 9, background: "#22c55e",
                      borderRadius: "50%", border: "1.5px solid #1e1e1e",
                    }} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ color: "#fff", fontSize: 13, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {friend.displayName || friend.username}
                    </div>
                    <div style={{ color: "#22c55e", fontSize: 11 }}>Online</div>
                  </div>
                </button>
              ))}
            </div>

            {/* My profile strip */}
            <div style={{ borderTop: "1px solid #2a2a2a", padding: "7px 12px", display: "flex", alignItems: "center", gap: 9, flexShrink: 0 }}>
              <UserAvatar username={robloxUser || "?"} avatarUrl={robloxAvatarUrl} size={28} />
              <span style={{ color: "#d1d5db", fontSize: 13, fontWeight: 600, flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {robloxUser || "Guest"}
              </span>
              <span style={{ width: 9, height: 9, background: "#22c55e", borderRadius: "50%", flexShrink: 0 }} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ─── Main App ──────────────────────────────────────────────────────────────

function MainApp({ accessKey, onLogout }: { accessKey: string; onLogout: () => void }) {
  const [activeTab, setActiveTab] = useState("Robux");
  const [robuxBalance, setRobuxBalance] = useState(() => parseInt(localStorage.getItem("robux_balance") || "10000"));
  const [showSettings, setShowSettings] = useState(false);
  const [showSendRobux, setShowSendRobux] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [robloxUser, setRobloxUserState] = useState(() => localStorage.getItem("roblox_user") || "");
  const [robloxAvatarUrl, setRobloxAvatarUrl] = useState(() => localStorage.getItem("roblox_avatar_url") || "");
  const [toasts, setToasts] = useState<ToastData[]>([]);

  const addToast = (amount: number, recipient: { name: string; avatar: string }) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, amount, recipientName: recipient.name, recipientAvatar: recipient.avatar }]);
  };
  const dismissToast = (id: number) => setToasts(prev => prev.filter(t => t.id !== id));

  useEffect(() => {
    const balanceHandler = () => setRobuxBalance(parseInt(localStorage.getItem("robux_balance") || "10000"));
    const userHandler = () => {
      setRobloxUserState(localStorage.getItem("roblox_user") || "");
      setRobloxAvatarUrl(localStorage.getItem("roblox_avatar_url") || "");
    };
    window.addEventListener("robux_balance_changed", balanceHandler);
    window.addEventListener("roblox_user_changed", userHandler);
    return () => {
      window.removeEventListener("robux_balance_changed", balanceHandler);
      window.removeEventListener("roblox_user_changed", userHandler);
    };
  }, []);

  if (accessKey === "ADMIN") {
    return <div style={{ height: "100vh" }}><AdminDashboard onClose={onLogout} /></div>;
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", overflow: "hidden" }}>
      {/* Header — matches real Roblox navbar layout */}
      <header style={{ height: 52, display: "flex", alignItems: "center", background: "#1a1a1a", borderBottom: "1px solid #2a2a2a", flexShrink: 0, zIndex: 30, paddingLeft: 12, paddingRight: 8 }}>

        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", paddingRight: 12, flexShrink: 0 }}>
          <img src={ROBLOX_LOGO} alt="ROBLOX" style={{ height: 18, objectFit: "contain" }} />
        </div>

        {/* Nav links — left side, right after logo, like real Roblox */}
        <nav style={{ display: "flex", alignItems: "stretch", height: "100%" }}>
          {NAV_TABS.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              style={{
                padding: "0 16px", height: "100%", fontSize: 14, fontWeight: 600,
                color: activeTab === tab ? "#fff" : "#9ca3af",
                borderBottom: `2px solid ${activeTab === tab ? "#fff" : "transparent"}`,
                letterSpacing: "0.01em",
                transition: "all 0.15s",
              }}
              onMouseEnter={e => { if (activeTab !== tab) { e.currentTarget.style.color = "#e5e7eb"; e.currentTarget.style.borderBottomColor = "#4b5563"; } }}
              onMouseLeave={e => { if (activeTab !== tab) { e.currentTarget.style.color = "#9ca3af"; e.currentTarget.style.borderBottomColor = "transparent"; } }}
            >{tab}</button>
          ))}
        </nav>

        {/* Search bar — right side, expands to fill remaining space, like real Roblox */}
        <div style={{ display: "flex", alignItems: "center", background: "#2a2a2a", border: `1px solid ${searchFocused ? "#6b7280" : "#3a3a3a"}`, borderRadius: 4, padding: "0 10px", height: 32, gap: 7, flex: 1, maxWidth: 480, marginLeft: "auto", marginRight: 12, transition: "border-color 0.15s" }}>
          <SearchIcon />
          <input
            type="search"
            placeholder="Search"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            style={{ flex: 1, background: "none", border: "none", outline: "none", color: "#fff", fontSize: 13, minWidth: 0 }}
          />
        </div>

        {/* Right side action buttons */}
        <div style={{ display: "flex", alignItems: "center", gap: 2, flexShrink: 0 }}>

          {/* Notification bell */}
          <button style={{ width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 6, color: "#9ca3af", position: "relative", transition: "all 0.15s" }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.07)"; e.currentTarget.style.color = "#fff"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#9ca3af"; }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/>
            </svg>
            <span style={{ position: "absolute", top: 5, right: 5, width: 8, height: 8, background: "#ef4444", borderRadius: "50%", border: "1.5px solid #1a1a1a" }} />
          </button>

          {/* Chat bubble */}
          <button style={{ width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 6, color: "#9ca3af", transition: "all 0.15s" }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.07)"; e.currentTarget.style.color = "#fff"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#9ca3af"; }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
            </svg>
          </button>

          {/* Robux balance */}
          <button onClick={() => setShowSendRobux(true)}
            style={{ display: "flex", alignItems: "center", gap: 5, padding: "4px 10px", borderRadius: 6, transition: "background 0.15s" }}
            onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.07)")}
            onMouseLeave={e => (e.currentTarget.style.background = "transparent")}>
            <RobuxIcon size={16} />
            <span style={{ color: "#fff", fontSize: 14, fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>{robuxBalance.toLocaleString()}</span>
          </button>

          {/* Avatar + username */}
          <button onClick={() => setShowSettings(true)}
            style={{ display: "flex", alignItems: "center", gap: 7, padding: "4px 8px", borderRadius: 6, transition: "background 0.15s" }}
            onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.07)")}
            onMouseLeave={e => (e.currentTarget.style.background = "transparent")}>
            <UserAvatar username={robloxUser || "?"} avatarUrl={robloxAvatarUrl || undefined} size={28} />
            {robloxUser && (
              <span style={{ color: "#d1d5db", fontSize: 13, fontWeight: 500, maxWidth: 90, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{robloxUser}</span>
            )}
          </button>

          {/* Settings gear */}
          <button onClick={() => setShowSettings(true)}
            style={{ width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 6, color: "#9ca3af", transition: "all 0.15s" }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.07)"; e.currentTarget.style.color = "#fff"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#9ca3af"; }}>
            <SettingsIcon size={16} />
          </button>

          {/* Admin */}
          {accessKey === "ADMIN" && (
            <button onClick={() => setShowAdmin(true)}
              style={{ width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 6, color: "#9ca3af", transition: "all 0.15s" }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.07)"; e.currentTarget.style.color = "#fff"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#9ca3af"; }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>
            </button>
          )}
        </div>
      </header>

      {/* Main content: sidebar + page */}
      <div style={{ flex: 1, overflow: "hidden", display: "flex", background: "#0d0e11" }}>
        <LeftSidebar robloxUser={robloxUser} robloxAvatarUrl={robloxAvatarUrl || undefined} onOpenSendRobux={() => setShowSendRobux(true)} />
        <div style={{ flex: 1, overflowY: "auto" }}>
        {activeTab === "Robux" ? (
          <div style={{ maxWidth: 760, margin: "0 auto", padding: "20px 24px" }}>
            {/* Balance display — smaller */}
            <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 10 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  background: "#1c1c1e",
                  borderRadius: 999,
                  padding: "6px 8px 6px 12px",
                  gap: 10,
                  minWidth: 0
                }}
              >
                {/* Balance */}
                <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <RobuxIcon size={16} />
                  <span
                    style={{
                      color: "#fff",
                      fontSize: 12,
                      fontWeight: 800,
                      fontVariantNumeric: "tabular-nums",
                      letterSpacing: "-0.02em"
                    }}
                  >
                    {robuxBalance.toLocaleString()}
                  </span>
                </div>

                {/* Send button */}
                <button
                  onClick={() => setShowSendRobux(true)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 4,
                    background: "#2c2c2e",
                    borderRadius: 999,
                    padding: "5px 9px",
                    color: "#fff",
                    fontSize: 10,
                    fontWeight: 600,
                    transition: "background 0.15s",
                    flexShrink: 0
                  }}
                  onMouseEnter={e => (e.currentTarget.style.background = "#3a3a3c")}
                  onMouseLeave={e => (e.currentTarget.style.background = "#2c2c2e")}
                >
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 17V3" />
                    <path d="M6 9l6-6 6 6" />
                    <path d="M3 21h18" />
                  </svg>

                  Send
                </button>
              </div>
            </div>

            {/* Hero heading */}
            <div style={{ textAlign: "center", marginBottom: 32 }}>
              <h1 style={{ fontSize: 48, fontWeight: 900, color: "#fff", lineHeight: 1.1, letterSpacing: "-0.025em" }}>
                Enjoy up to 25%<br />more Robux
              </h1>
            </div>

            {/* Bonus item */}
            <div style={{ marginBottom: 24 }}>
              <h2 style={{ color: "#fff", fontWeight: 700, fontSize: 16, marginBottom: 12 }}>Bonus item we picked for you</h2>
              <div style={{ borderRadius: 12, overflow: "hidden", border: "1px solid #2a2a2a", background: "#111111" }}>
                <div style={{ position: "relative", height: 180, overflow: "hidden" }}>
                  <img src={RPG_BUNDLE} alt="RPG Bundle" style={{ position: "absolute", right: 0, top: 0, width: "50%", height: "100%", objectFit: "cover" }} />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, #111111, rgba(17,17,17,0.6) 50%, transparent)", zIndex: 1 }} />
                  <div style={{ position: "relative", zIndex: 2, padding: "20px 24px" }}>
                    <span style={{ background: "#252525", color: "#d1d5db", fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 999, display: "inline-block", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.05em" }}>RIVALS</span>
                    <h3 style={{ color: "#fff", fontWeight: 700, fontSize: 20 }}>RPG Bundle!</h3>
                  </div>
                </div>
                <div style={{ borderTop: "1px solid #2a2a2a" }}>
                  {VP_PACKAGES.map((pkg, i) => (
                    <PackageRow key={i} {...pkg} last={i === VP_PACKAGES.length - 1} />
                  ))}
                </div>
              </div>
            </div>

            {/* Robux packages */}
            <div style={{ marginBottom: 32 }}>
              <h2 style={{ color: "#fff", fontWeight: 700, fontSize: 16, marginBottom: 12 }}>Robux packages</h2>
              <div style={{ borderRadius: 12, overflow: "hidden", border: "1px solid #2a2a2a", background: "#111111" }}>
                {BP_PACKAGES.map((pkg, i) => (
                  <PackageRow key={i} {...pkg} last={i === BP_PACKAGES.length - 1} />
                ))}
              </div>
            </div>

            {/* New on Roblox / Roblox Plus */}
            <div style={{ marginBottom: 32 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                <SparkleIcon size={20} />
                <h2 style={{ color: "#fff", fontWeight: 700, fontSize: 20 }}>New on Roblox</h2>
              </div>
              <div style={{ borderRadius: 12, border: "1px solid #2a2a2a", background: "#111111", padding: 20 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
                  <img src={ROBLOX_PLUS} alt="Roblox Plus" style={{ width: 16, height: 16, objectFit: "contain" }} />
                  <span style={{ color: "#fff", fontWeight: 700, fontSize: 14 }}>Get Roblox Plus</span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px 32px", marginBottom: 24 }}>
                  {PLUS_FEATURES.map((f, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                      <span style={{ color: "#9ca3af", marginTop: 2, flexShrink: 0 }}><PlusFeatureIcon icon={f.icon} /></span>
                      <span style={{ color: "#d1d5db", fontSize: 12, lineHeight: 1.4 }}>{f.label}</span>
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", gap: 12 }}>
                  <button style={{ flex: 1, background: "#1a1a1a", border: "1px solid #3a3a3a", color: "#fff", fontSize: 14, fontWeight: 600, padding: "10px", borderRadius: 4, transition: "background 0.15s" }}
                    onMouseEnter={e => (e.currentTarget.style.background = "#222222")}
                    onMouseLeave={e => (e.currentTarget.style.background = "#1a1a1a")}>
                    $4.99/month
                  </button>
                  <button style={{ flex: 1, background: "#1a1a1a", border: "1px solid #3a3a3a", color: "#fff", fontSize: 14, fontWeight: 600, padding: "10px", borderRadius: 4, transition: "background 0.15s" }}
                    onMouseEnter={e => (e.currentTarget.style.background = "#222222")}
                    onMouseLeave={e => (e.currentTarget.style.background = "#1a1a1a")}>
                    Learn more
                  </button>
                </div>
              </div>
            </div>

            {/* FAQ */}
            <div style={{ marginBottom: 32 }}>
              <h2 style={{ color: "#fff", fontWeight: 700, fontSize: 24, marginBottom: 16 }}>FAQ</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {FAQ_ITEMS.map((item, i) => (
                  <div key={i} style={{ border: "1px solid #2a2a2a", borderRadius: 8, overflow: "hidden", cursor: "pointer" }}
                    onClick={() => setFaqOpen(faqOpen === i ? null : i)}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 16px" }}>
                      <span style={{ color: "#fff", fontWeight: 500, fontSize: 14 }}>{item.q}</span>
                      <span style={{ color: "#6b7280", transition: "transform 0.2s", transform: faqOpen === i ? "rotate(180deg)" : "rotate(0deg)" }}>
                        <ChevronDownIcon size={16} />
                      </span>
                    </div>
                    {faqOpen === i && (
                      <div style={{ padding: "0 16px 14px", color: "#9ca3af", fontSize: 14, lineHeight: 1.6, borderTop: "1px solid #2a2a2a" }}>
                        <div style={{ paddingTop: 12 }}>{item.a}</div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div style={{ borderTop: "1px solid #2a2a2a", paddingTop: 24, paddingBottom: 32 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap", marginBottom: 12 }}>
                {["Marketplace", "FAQ", "Terms of Use", "Privacy Policy"].map(link => (
                  <a key={link} href="#" style={{ color: "#9ca3af", fontSize: 13, transition: "color 0.15s" }}
                    onMouseEnter={e => ((e.target as HTMLElement).style.color = "#fff")}
                    onMouseLeave={e => ((e.target as HTMLElement).style.color = "#9ca3af")}>
                    {link}
                  </a>
                ))}
                <a href="#" style={{ color: "#9ca3af", fontSize: 13, marginLeft: "auto" }}>English (United States)</a>
              </div>
              <p style={{ color: "#4b5563", fontSize: 12 }}>©2026 Roblox Corporation. Roblox, the Roblox logo and Powering Imagination are among our registered and unregistered trademarks in the U.S. and other countries.</p>
            </div>
          </div>
        ) : (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "60vh" }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>🎮</div>
              <h2 style={{ color: "#fff", fontWeight: 700, fontSize: 20, marginBottom: 8 }}>{activeTab}</h2>
              <p style={{ color: "#6b7280", fontSize: 14 }}>This section is coming soon.</p>
            </div>
          </div>
        )}
        </div>
      </div>

      {showSettings && (
        <SettingsPanel onClose={() => setShowSettings(false)} accessKey={accessKey} onLogout={onLogout} />
      )}
      {showSendRobux && (
        <SendRobuxModal robuxBalance={robuxBalance} robloxUser={robloxUser} onClose={() => setShowSendRobux(false)} onSend={(amount, recipient) => {
          const newBalance = Math.max(0, robuxBalance - amount);
          localStorage.setItem("robux_balance", String(newBalance));
          window.dispatchEvent(new Event("robux_balance_changed"));
          setShowSendRobux(false);
          addToast(amount, recipient);
        }} />
      )}

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
      <ChatBar robloxUser={robloxUser} robloxAvatarUrl={robloxAvatarUrl || undefined} />
    </div>
  );
}

export default function App() {
  const [accessKey, setAccessKey] = useState<string | null>(() => sessionStorage.getItem("access_key"));

  const handleSuccess = (key: string) => {
    sessionStorage.setItem("access_key", key);
    setAccessKey(key);
  };

  const handleLogout = () => {
    sessionStorage.removeItem("access_key");
    setAccessKey(null);
  };

  if (!accessKey) {
    return <KeyGate onSuccess={handleSuccess} />;
  }

  return <MainApp accessKey={accessKey} onLogout={handleLogout} />;
}
