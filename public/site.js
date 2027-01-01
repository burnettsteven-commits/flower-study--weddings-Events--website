/* Visit counting. No cookies and nothing that identifies a person. */
const counting = () => {
  try { if (localStorage.getItem("no-count")) return false; } catch {}
  return !navigator.globalPrivacyControl;
};
const count = (type, topic) => {
  if (!counting()) return Promise.resolve();
  const q = new URLSearchParams(location.search);
  const body = JSON.stringify({ type, topic, page: location.pathname, ref: document.referrer, source: q.get("utm_source"), campaign: q.get("utm_campaign") });
  return fetch("/hit", { method: "POST", body, keepalive: true }).catch(() => {});
};
count("view");
document.addEventListener("click", e => {
  const h = e.target.closest?.("a")?.href || "";
  const type = h.startsWith("tel:") ? "call" : h.startsWith("mailto:") ? "email" : h.includes("calendar.app.google") ? "chat" : /instagram\.com|facebook\.com/.test(h) ? "social" : "";
  if (type) count(type);
});
document.querySelector("video")?.addEventListener("play", () => count("video"), { once: true });
const optOut = document.getElementById("no-count");
if (optOut) {
  const show = () => { optOut.textContent = counting() ? "Do not count my visits" : "Count my visits again"; };
  show();
  optOut.addEventListener("click", () => {
    try { counting() ? localStorage.setItem("no-count", "1") : localStorage.removeItem("no-count"); } catch {}
    show();
  });
}

/* Enquiry form. It opens the visitor's own email app with the message written out.
   To have enquiries sent straight from the page instead, create a form at a service
   such as Formspree and paste its address between the quotes below. */
const FORM_ENDPOINT = "";
const EMAIL = "flowerstudyweddings@gmail.com";

const form = document.getElementById("enquiry");
if (form) {
  const done = document.getElementById("done"), text = document.getElementById("msg");
  const dateLabel = document.getElementById("date-label"), placeLabel = document.getElementById("place-label");
  const type = form.elements.type, KEY = "enquiry-draft";

  const relabel = () => {
    const f = type.value === "Funeral flowers";
    dateLabel.textContent = f ? "Date and time of the service" : "Date, if you have one";
    placeLabel.textContent = f ? "Funeral director, church or crematorium" : "Venue or town";
  };
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY) || "{}");
    for (const k in saved) if (form.elements[k]) form.elements[k].value = saved[k];
  } catch {}
  const choose = () => {
  const pick = { "#wedding": "Wedding flowers", "#event": "Event flowers", "#corporate": "Corporate flowers", "#funeral": "Funeral flowers", "#workshop": "Workshop" }[location.hash];
  if (pick) type.value = pick;
  relabel();
  };
  choose();
  addEventListener("hashchange", choose);
  type.addEventListener("change", relabel);
  form.addEventListener("input", () => {
    try { sessionStorage.setItem(KEY, JSON.stringify(Object.fromEntries(new FormData(form)))); } catch {}
  });

  form.addEventListener("submit", async e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    const counted = count("enquiry", d.type);
    const body = [
      "Enquiry: " + d.type, "Name: " + d.name, "Phone: " + (d.phone || "not given"), "Email: " + d.email,
      dateLabel.textContent + ": " + (d.date || "not given"), placeLabel.textContent + ": " + (d.place || "not given"), "", d.message
    ].join("\n");
    text.textContent = body;
    if (FORM_ENDPOINT) {
      try {
        const r = await fetch(FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(d) });
        if (!r.ok) throw 0;
        document.getElementById("done-title").textContent = "Enquiry sent";
        document.getElementById("done-note").textContent = "Here is a copy of what you sent.";
        try { sessionStorage.removeItem(KEY); } catch {}
      } catch {
        document.getElementById("done-title").textContent = "Your enquiry did not send";
        document.getElementById("done-note").textContent = "Copy the message below and email it to " + EMAIL + ", or call 07904 948921.";
      }
    } else {
      // Opening the email app can cancel the count, so give it a moment to finish first.
      await Promise.race([counted, new Promise(r => setTimeout(r, 400))]);
      location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(d.type + " enquiry from " + d.name) + "&body=" + encodeURIComponent(body);
    }
    done.hidden = false;
    done.focus();
  });
  document.getElementById("copy").addEventListener("click", async e => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText(text.textContent); b.textContent = "Message copied"; }
    catch { b.textContent = "Press and hold the message to copy it"; }
  });
}
document.addEventListener("click", e => {
  const m = document.querySelector(".menu[open]");
  if (m && !m.contains(e.target)) m.open = false;
});
document.addEventListener("keydown", e => {
  const m = document.querySelector(".menu[open]");
  if (m && e.key === "Escape") { m.open = false; m.querySelector("summary").focus(); }
});
