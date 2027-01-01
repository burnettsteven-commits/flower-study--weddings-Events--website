// Serves the website, counts visits without cookies, and shows the private dashboard at /insights.
import { dashboard, setup } from "./dashboard.js";

const PAGES = new Set(["/", "/weddings", "/events", "/corporate", "/funeral-flowers", "/portfolio", "/our-pricing", "/areas", "/our-story", "/contact-us", "/privacy"]);
const TYPES = new Set(["view", "call", "email", "chat", "enquiry", "social", "video"]);
const TOPICS = new Set(["Wedding flowers", "Event flowers", "Corporate flowers", "Funeral flowers", "Workshop", "Something else"]);
const BOTS = /bot|crawl|spider|slurp|headless|preview|lighthouse|monitor|facebookexternalhit/i;
const KEEP_DAYS = 760;

const day = (t = Date.now()) => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London" }).format(t);
const tidy = (s, n = 40) => String(s ?? "").toLowerCase().replace(/[^a-z0-9 ._-]/g, "").trim().slice(0, n);

// Turns the page someone came from into a name you would recognise.
function sourceName(ref, utm, host) {
  if (utm) return tidy(utm);
  let h;
  try { h = new URL(ref).hostname.replace(/^(www|m|l|lm|uk)\./, ""); } catch { return "direct"; }
  if (h === host.replace(/^www\./, "")) return "internal";
  if (/(^|\.)google\./.test(h)) return "google";
  for (const [k, v] of [["bing.", "bing"], ["duckduckgo", "duckduckgo"], ["instagram", "instagram"], ["facebook", "facebook"], ["pinterest", "pinterest"],
    ["tiktok", "tiktok"], ["chatgpt", "chatgpt"], ["openai", "chatgpt"], ["claude.ai", "claude"], ["perplexity", "perplexity"], ["copilot", "copilot"]]) if (h.includes(k)) return v;
  return tidy(h);
}

async function setUpTable(db) {
  await db.batch([
    db.prepare("CREATE TABLE IF NOT EXISTS hits (id INTEGER PRIMARY KEY, day TEXT NOT NULL, host TEXT, type TEXT NOT NULL, page TEXT, visit INTEGER, source TEXT, campaign TEXT, topic TEXT, device TEXT, country TEXT, place TEXT)"),
    db.prepare("CREATE INDEX IF NOT EXISTS hits_day ON hits (host, day)"),
  ]);
}

async function record(req, env) {
  const url = new URL(req.url), done = new Response(null, { status: 204 });
  if (!env.DB || req.method !== "POST" || req.headers.get("Origin") !== url.origin) return done;
  const ua = req.headers.get("User-Agent") || "";
  if (!ua || BOTS.test(ua) || req.headers.get("Sec-GPC") === "1") return done;
  let b;
  try { const t = await req.text(); if (t.length > 1500) return done; b = JSON.parse(t); } catch { return done; }
  if (!b || !TYPES.has(b.type)) return done;
  let page = String(b.page || "/").replace(/\.html$/, "").replace(/(.)\/$/, "$1").replace(/^\/index$/, "/");
  if (!PAGES.has(page)) page = "other";
  const source = sourceName(b.ref, b.source, url.hostname), cf = req.cf || {};
  const row = [day(), url.hostname, b.type, page, b.type === "view" && source !== "internal" ? 1 : 0, source, tidy(b.campaign),
    TOPICS.has(b.topic) ? b.topic : "", /mobi|android|iphone/i.test(ua) ? "phone" : /ipad|tablet/i.test(ua) ? "tablet" : "computer",
    String(cf.country || "").slice(0, 2), String(cf.city || "").slice(0, 60)];
  const save = () => env.DB.prepare("INSERT INTO hits (day, host, type, page, visit, source, campaign, topic, device, country, place) VALUES (?,?,?,?,?,?,?,?,?,?,?)").bind(...row).run();
  try { await save(); }
  catch (e) { if (!/no such table/i.test(String(e))) { console.error(e); return done; } await setUpTable(env.DB); await save(); }
  return done;
}

async function allowed(req, env) {
  const m = /^Basic (.+)$/.exec(req.headers.get("Authorization") || "");
  if (!m) return false;
  let given;
  try { given = new TextDecoder().decode(Uint8Array.from(atob(m[1]), c => c.charCodeAt(0))).split(":").slice(1).join(":"); } catch { return false; }
  const h = s => crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  const [a, b] = (await Promise.all([h(given), h(env.DASH_PASSWORD)])).map(x => new Uint8Array(x));
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    if (url.pathname === "/hit") return record(req, env).catch(e => (console.error(e), new Response(null, { status: 204 })));
    if (url.pathname === "/insights") {
      const headers = { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow", "Referrer-Policy": "no-referrer", "X-Frame-Options": "DENY" };
      if (!env.DASH_PASSWORD || env.DASH_PASSWORD.length < 10 || !env.DB) return new Response(setup(!!env.DB), { status: 503, headers });
      if (!(await allowed(req, env))) return new Response("Password needed.", { status: 401, headers: { ...headers, "Content-Type": "text/plain", "WWW-Authenticate": 'Basic realm="Flower Study insights", charset="UTF-8"' } });
      await setUpTable(env.DB);
      ctx.waitUntil(env.DB.prepare("DELETE FROM hits WHERE day < ?").bind(day(Date.now() - KEEP_DAYS * 864e5)).run());
      return new Response(await dashboard(env.DB, url, day), { headers });
    }
    return env.ASSETS.fetch(req);
  },
};
