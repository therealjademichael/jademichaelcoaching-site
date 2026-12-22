// POST /api/newsletter  { email }
// The newsletter box in the footer. Adds the person to the Monday board "Jade Michael Co CRM",
// the one contact list for both companies, with the tags "Jade Michael" and "JadeMichael.co Newsletter".
// Someone already on the list keeps their row and every tag they have; this only adds to it.
// Needs MONDAY_TOKEN in Netlify. Nothing secret lives in this repo.
const BOARD = process.env.CRM_BOARD_ID || "18441421918";
const C = { email: "email_mm9dztny", asked: "color_mm9dqn4g", first: "date_mm9d9vws", where: "text_mm9d7gre", tags: "dropdown_mm9fzk4v" };
const TAGS = ["Jade Michael", "JadeMichael.co Newsletter"]; // whose world, then how they arrived
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/;
const OURS = /^(www\.)?jademichael\.co$|^([a-z0-9-]+--)?elaborate-mooncake-3b4d74\.netlify\.app$/;

const json = (statusCode, body) => ({ statusCode, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });

async function monday(query, variables) {
  const res = await fetch("https://api.monday.com/v2", {
    method: "POST",
    headers: { Authorization: process.env.MONDAY_TOKEN, "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.errors || data.error_message) throw new Error("Monday " + res.status + ": " + JSON.stringify(data.errors || data.error_message || "").slice(0, 300));
  return data.data;
}

async function findPerson(email) {
  const d = await monday(
    `query($b: ID!, $c: String!, $v: [String]!) {
      items_page_by_column_values(board_id: $b, limit: 1, columns: [{column_id: $c, column_values: $v}]) {
        items { id column_values(ids: ["${C.tags}"]) { text } }
      }
    }`,
    { b: BOARD, c: C.email, v: [email] }
  );
  const it = d.items_page_by_column_values.items[0];
  if (!it) return null;
  const tags = String(((it.column_values || [])[0] || {}).text || "").split(",").map((t) => t.trim()).filter(Boolean);
  return { id: it.id, tags };
}

async function join(email, where) {
  const p = await findPerson(email);
  if (p) {
    await monday(
      `mutation($b: ID!, $i: ID!, $v: JSON!) { change_multiple_column_values(board_id: $b, item_id: $i, column_values: $v, create_labels_if_missing: true) { id } }`,
      { b: BOARD, i: String(p.id), v: JSON.stringify({ [C.asked]: { label: "Yes" }, [C.tags]: { labels: [...new Set([...p.tags, ...TAGS])] } }) }
    );
    return;
  }
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Denver" }).format(new Date());
  await monday(
    `mutation($b: ID!, $n: String!, $v: JSON!) { create_item(board_id: $b, item_name: $n, column_values: $v, create_labels_if_missing: true) { id } }`,
    { b: BOARD, n: email, v: JSON.stringify({
      [C.email]: { email, text: email }, [C.asked]: { label: "Yes" }, [C.tags]: { labels: TAGS },
      [C.first]: { date: today }, [C.where]: where,
    }) }
  );
}

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") return json(405, { error: "POST only" });
  // Only our own pages may post here.
  const h = event.headers || {};
  let host = "";
  try { host = new URL(h.origin || h.Origin || h.referer || h.Referer || "").hostname; } catch {}
  if (!OURS.test(host)) return json(403, { error: "Not allowed" });
  let body = {};
  try { body = JSON.parse(event.body || "{}") || {}; } catch {}
  if (body.company) return json(200, { ok: true }); // a robot filled the hidden box
  const email = String(body.email || "").trim().toLowerCase();
  if (email.length > 254 || !EMAIL.test(email)) return json(400, { error: "That email does not look right." });
  if (!process.env.MONDAY_TOKEN) return json(503, { error: "Not ready" });
  try {
    await join(email, "Newsletter signup on " + host);
    return json(200, { ok: true });
  } catch (e) {
    console.error(e);
    return json(502, { error: "Could not save" });
  }
};
