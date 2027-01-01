const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const LIVE = "www.flowerstudyweddings.co.uk";
const PAGE = { "/": "Home", "/weddings": "Weddings", "/events": "Events", "/corporate": "Corporate", "/funeral-flowers": "Funeral flowers", "/portfolio": "Portfolio", "/our-pricing": "Prices", "/areas": "Areas", "/our-story": "Our story", "/contact-us": "Contact", "/privacy": "Privacy", other: "Other" };
const ACT = { enquiry: "Enquiry form", call: "Phone number tapped", email: "Email address tapped", chat: "Chat booking opened" };
const SRC = { direct: "Direct or unknown", google: "Google", bing: "Bing", duckduckgo: "DuckDuckGo", instagram: "Instagram", facebook: "Facebook", pinterest: "Pinterest", tiktok: "TikTok", chatgpt: "ChatGPT", claude: "Claude", perplexity: "Perplexity", copilot: "Copilot" };
const n = x => Number(x || 0).toLocaleString("en-GB");
const pl = (x, one, many) => `${n(x)} ${x === 1 ? one : many}`;
const nice = d => new Date(d + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
const ACTS = "('enquiry','call','email','chat')";

const CSS = `@font-face{font-family:Bodoni;src:url(/fonts/bodoni-moda-500.woff2);font-weight:500}@font-face{font-family:Figtree;src:url(/fonts/figtree.woff2);font-weight:300 900}
*{box-sizing:border-box;min-width:0}body{margin:0;background:#fff6f7;color:#1d2b26;font:16px/1.5 Figtree,system-ui,sans-serif;color-scheme:light}
h1,h2{font-family:Bodoni,Georgia,serif;font-weight:500;line-height:1.15;margin:0}h1{font-size:1.9rem}h2{font-size:1.35rem;margin-bottom:12px}p{margin:0 0 .8em;max-width:65ch}a{color:inherit}
.w{width:min(1120px,100% - 32px);margin-inline:auto}.top{background:#133a2f;color:#fff;padding:22px 0}.top .w{display:flex;flex-wrap:wrap;gap:14px 28px;align-items:center;justify-content:space-between}
nav{display:flex;flex-wrap:wrap;gap:8px}nav a{min-height:44px;display:flex;align-items:center;padding:0 14px;border:1.5px solid #ffffff80;border-radius:3px;text-decoration:none;font-weight:600}nav a[aria-current]{background:#fbe2e6;color:#133a2f;border-color:#fbe2e6}
main{padding:24px 0 56px}section{background:#fff;padding:22px;margin-bottom:18px;border:1px solid #133a2f26}
.k{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}.k b{display:block;font:500 2.5rem/1.1 Bodoni,Georgia,serif}.k span{display:block;font-weight:600}.k small{color:#4b5a54;font-size:.9rem}
.g{display:grid;grid-template-columns:1fr 1fr;gap:18px}.g section{margin:0}.g{margin-bottom:18px}
.c{display:flex;align-items:flex-end;gap:2px;height:190px;border-bottom:1px solid #1d2b2680;position:relative;margin-top:26px}.c:before{content:attr(data-max);position:absolute;top:-24px;left:0;font-size:.86rem;color:#4b5a54}.c i{flex:1;height:100%;display:flex;align-items:flex-end;max-width:40px}.c i:before{content:"";width:100%;height:var(--h);background:#133a2f;border-radius:3px 3px 0 0}.c i:hover:before,.c i.on:before{background:#97404f}
.ax{display:flex;justify-content:space-between;font-size:.86rem;color:#4b5a54;padding-top:6px}#tip{min-height:1.5em;font-weight:600;margin:10px 0 0}
.b{display:grid;grid-template-columns:1fr auto;gap:2px 12px;margin-bottom:11px}.b em{grid-column:1/-1;height:8px;background:#133a2f14;font-style:normal}.b em:before{content:"";display:block;height:8px;width:var(--h);background:#133a2f;border-radius:0 3px 3px 0}.b span:first-child{overflow-wrap:anywhere}
table{width:100%;border-collapse:collapse}th,td{text-align:right;padding:9px 0 9px 10px;border-top:1px solid #133a2f26;font-weight:500}th:first-child{text-align:left;padding-left:0}thead th{border:0;font-size:.88rem;color:#4b5a54}
.say li{padding:9px 0;border-top:1px solid #133a2f26}ul{list-style:none;margin:0;padding:0}.q{color:#4b5a54;font-size:.92rem}summary{cursor:pointer;padding:10px 0;font-weight:600}:focus-visible{outline:3px solid #37497a;outline-offset:2px}
@media(max-width:760px){.k{grid-template-columns:1fr 1fr}.g{grid-template-columns:1fr}section{padding:18px 16px}}`;
const shell = (body, head = "") => `<!DOCTYPE html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Flower Study insights</title><link rel="icon" href="/img/icon-180.png"><style>${CSS}</style></head><body>${head}<main class="w">${body}</main></body></html>`;

export const setup = hasDb => shell(`<section><h1>Insights are nearly ready</h1><p style="margin-top:14px">${hasDb ? "Visits are already being counted. Choose a password to open this page." : "The visit counter is not connected yet."}</p>${hasDb ? "<p>In Cloudflare, open this project, then Settings, then Variables and Secrets. Add a <strong>Secret</strong> named <strong>DASH_PASSWORD</strong>, type a password of at least 10 characters that you do not use elsewhere, and deploy. Then reload this page.</p>" : ""}</section>`);

const change = (now, was, label) => was ? (now === was ? `Same as the ${label} before` : `${n(Math.abs(now - was))} ${now > was ? "more" : "fewer"} than the ${label} before`) : `Nothing recorded in the ${label} before`;
function bars(rows, name, none) {
  if (!rows.length) return `<p class="q">${none}</p>`;
  const top = Math.max(...rows.map(r => r.n));
  return rows.map(r => `<div class="b"><span>${esc(name(r.k))}</span><span>${n(r.n)}</span><em style="--h:${(r.n / top * 100).toFixed(1)}%"></em></div>`).join("");
}

export async function dashboard(db, url, day) {
  const days = [7, 28, 90, 365].includes(+url.searchParams.get("days")) ? +url.searchParams.get("days") : 28;
  const label = { 7: "7 days", 28: "28 days", 90: "90 days", 365: "year" }[days];
  const seen = (await db.prepare("SELECT host k, COUNT(*) n FROM hits GROUP BY host ORDER BY n DESC").all()).results;
  const hosts = seen.map(r => r.k);
  const want = url.searchParams.get("site");
  const host = hosts.includes(want) ? want : hosts.includes(LIVE) ? LIVE : hosts[0] || url.hostname;
  // Noon UTC keeps whole-day steps clear of clock changes.
  const today = Date.parse(day() + "T12:00:00Z"), at = i => new Date(today - i * 864e5).toISOString().slice(0, 10);
  const from = at(days - 1), prev = at(2 * days - 1);
  const q = (sql, ...p) => db.prepare(sql).bind(host, ...p);
  const W = "FROM hits WHERE host=? AND day>=?";
  const [tot, was, daily, src, camp, pages, acts, topics, places, dev, first] = (await db.batch([
    q(`SELECT SUM(visit) v, SUM(type='view') p, SUM(type IN ${ACTS}) a ${W}`, from),
    q(`SELECT SUM(visit) v, SUM(type='view') p, SUM(type IN ${ACTS}) a ${W} AND day<?`, prev, from),
    q(`SELECT day k, SUM(visit) n, SUM(type IN ${ACTS}) a ${W} GROUP BY day`, from),
    q(`SELECT source k, COUNT(*) n ${W} AND visit=1 GROUP BY source ORDER BY n DESC LIMIT 8`, from),
    q(`SELECT campaign k, COUNT(*) n ${W} AND visit=1 AND campaign<>'' GROUP BY campaign ORDER BY n DESC LIMIT 6`, from),
    q(`SELECT page k, SUM(type='view') n, SUM(type IN ${ACTS}) a ${W} GROUP BY page ORDER BY n DESC`, from),
    q(`SELECT type k, COUNT(*) n ${W} AND type IN ${ACTS} GROUP BY type ORDER BY n DESC`, from),
    q(`SELECT topic k, COUNT(*) n ${W} AND type='enquiry' AND topic<>'' GROUP BY topic ORDER BY n DESC`, from),
    q(`SELECT CASE WHEN place='' THEN country ELSE place END k, COUNT(*) n ${W} AND visit=1 AND (place<>'' OR country<>'') GROUP BY 1 ORDER BY n DESC LIMIT 8`, from),
    q(`SELECT device k, COUNT(*) n ${W} AND visit=1 GROUP BY device ORDER BY n DESC`, from),
    db.prepare("SELECT MIN(day) d FROM hits WHERE host=?").bind(host),
  ])).map(r => r.results);
  const t = tot[0], w = was[0], v = t.v || 0, a = t.a || 0;
  const byDay = Object.fromEntries(daily.map(r => [r.k, r]));
  let series = Array.from({ length: days }, (_, i) => { const d = at(days - 1 - i); return { label: nice(d), n: byDay[d]?.n || 0, a: byDay[d]?.a || 0 }; });
  const weekly = days > 90;
  if (weekly) series = Array.from({ length: Math.ceil(days / 7) }, (_, i) => { const s = series.slice(i * 7, i * 7 + 7); return { label: "Week from " + s[0].label, n: s.reduce((x, r) => x + r.n, 0), a: s.reduce((x, r) => x + r.a, 0) }; });
  const top = Math.max(1, ...series.map(s => s.n));

  const say = [];
  const started = first[0]?.d;
  if (v < 30) say.push(`Only ${pl(v, "visit", "visits")} so far in this period. Wait for at least 30 before changing anything because of these numbers.`);
  else {
    const s = src.find(r => r.k !== "direct");
    if (s) say.push(`${esc(SRC[s.k] || s.k)} is your biggest known source, with ${n(s.n)} of ${n(v)} visits.`);
    const quiet = pages.find(r => r.n >= 20 && !r.a && !["/privacy", "other", "/"].includes(r.k));
    if (quiet) say.push(`${PAGE[quiet.k]} was viewed ${n(quiet.n)} times, but nobody called, emailed or enquired from it. Check its wording and buttons first.`);
    const good = pages.filter(r => r.n >= 20 && r.a && r.k !== "/contact-us").sort((x, y) => y.a / y.n - x.a / x.n)[0];
    if (good) say.push(`${PAGE[good.k]} does best at turning views into contact: ${n(good.a)} from ${pl(good.n, "view", "views")}. Send more people there.`);
    const phone = dev.find(r => r.k === "phone");
    if (phone && phone.n / v > .6) say.push(`${Math.round(phone.n / v * 100)}% of visits are on phones, so check every change on a phone first.`);
  }
  if (started && started > from) say.push(`Counting began on ${nice(started)}, so this period is not complete yet.`);

  const link = (d, x) => `<a href="?days=${d}&site=${encodeURIComponent(host)}"${d === days ? ' aria-current="page"' : ""}>${x}</a>`;
  return shell(`
<section class="k"><div><span>Visits</span><b>${n(v)}</b><small>${change(v, w.v || 0, label)}</small></div><div><span>Contact actions</span><b>${n(a)}</b><small>${change(a, w.a || 0, label)}</small></div><div><span>Actions per 100 visits</span><b>${v ? (a / v * 100).toFixed(1) : "–"}</b><small>${w.v ? ((w.a || 0) / w.v * 100).toFixed(1) + " in the " + label + " before" : "No earlier figure"}</small></div><div><span>Pages viewed</span><b>${n(t.p)}</b><small>${change(t.p || 0, w.p || 0, label)}</small></div></section>
<section><h2>What stands out</h2><ul class="say">${say.map(s => `<li>${s}</li>`).join("")}</ul></section>
<section><h2>Visits ${weekly ? "each week" : "each day"}</h2><div class="c" data-max="Highest: ${n(top === 1 && !v ? 0 : top)}" role="img" aria-label="Visits over the period. The figures are in the table below.">${series.map(s => `<i style="--h:${(s.n / top * 100).toFixed(1)}%" data-t="${esc(s.label)}: ${pl(s.n, "visit", "visits")}, ${pl(s.a, "contact action", "contact actions")}"></i>`).join("")}</div><div class="ax"><span>${series[0].label}</span><span>${series[series.length - 1].label}</span></div><p id="tip" aria-live="polite"></p>
<details><summary>Show as a table</summary><table><thead><tr><th>${weekly ? "Week" : "Day"}</th><th>Visits</th><th>Contact actions</th></tr></thead><tbody>${series.slice().reverse().map(s => `<tr><th>${s.label}</th><td>${n(s.n)}</td><td>${n(s.a)}</td></tr>`).join("")}</tbody></table></details></section>
<div class="g"><section><h2>Where visits come from</h2>${bars(src, k => SRC[k] || k, "No visits recorded yet.")}</section>
<section><h2>How people get in touch</h2>${bars(acts, k => ACT[k], "No contact actions yet.")}${topics.length ? `<h2 style="margin-top:22px">What the forms were about</h2>${bars(topics, k => k, "")}` : ""}</section></div>
<section><h2>Pages</h2><table><thead><tr><th>Page</th><th>Views</th><th>Contact actions</th></tr></thead><tbody>${pages.map(r => `<tr><th>${PAGE[r.k] || "Other"}</th><td>${n(r.n)}</td><td>${n(r.a)}</td></tr>`).join("") || '<tr><th>Nothing yet</th><td></td><td></td></tr>'}</tbody></table></section>
<div class="g"><section><h2>Where visitors are</h2>${bars(places, k => k, "No visits recorded yet.")}<p class="q">Approximate. Mobile networks often show a different city.</p></section>
<section><h2>Devices</h2>${bars(dev, k => k[0].toUpperCase() + k.slice(1), "No visits recorded yet.")}<h2 style="margin-top:22px">Campaign links</h2>${bars(camp, k => k, "None used yet. Add ?utm_source=instagram&amp;utm_campaign=bio to the end of a link to see its visits here.")}</section></div>
<section class="q"><h2 style="color:#1d2b26">How to read this</h2><p>A visit starts when someone arrives from outside the site. The same person coming back counts again. Contact actions are taps and form submissions, not confirmed bookings, so keep your own note of real enquiries.</p><p>Some visitors block counting, so true numbers are a little higher. To leave yourself out, open the <a href="/privacy">privacy page</a> on each of your devices and choose not to be counted.</p><p>Google searches are not shown here. See them in <a href="https://search.google.com/search-console">Google Search Console</a>.</p></section>
<script>{const t=document.getElementById("tip");for(const i of document.querySelectorAll(".c i")){const f=()=>{document.querySelector(".c .on")?.classList.remove("on");i.classList.add("on");t.textContent=i.dataset.t};i.addEventListener("pointerenter",f);i.addEventListener("click",f)}}</script>`,
  `<div class="top"><div class="w"><div><h1>Flower Study insights</h1>${host === LIVE ? "flowerstudyweddings.co.uk" : "Test site, not your real domain yet"}${hosts.length > 1 ? " " + hosts.filter(h => h !== host).map(h => `<a href="?days=${days}&site=${encodeURIComponent(h)}">See ${h === LIVE ? "the live site" : esc(h)}</a>`).join(" ") : ""}</div><nav aria-label="Period">${link(7, "7 days")}${link(28, "28 days")}${link(90, "90 days")}${link(365, "Year")}</nav></div></div>`);
}
