const SEC = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "DENY",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Content-Security-Policy": "base-uri 'self'; object-src 'none'; frame-ancestors 'none'; upgrade-insecure-requests",
};

function headersFor(path, contentType) {
  const h = {
    ...SEC,
    "Content-Type": contentType || "application/octet-stream",
    "Accept-Ranges": "bytes",
  };
  if (path.startsWith("/_astro/")) h["Cache-Control"] = "public, max-age=31536000, immutable";
  if (path.startsWith("/samples/")) h["Cache-Control"] = "public, max-age=604800";
  return h;
}

function candidates(pathname) {
  const out = [];
  const add = (p) => { if (p && !out.includes(p)) out.push(p); };
  add(pathname);
  if (pathname.endsWith("/")) add(pathname + "index.html");
  else add(pathname + "/index.html");
  return out;
}

async function readKey(env, key) {
  const res = await env.SITE_FILES.getWithMetadata(key, { type: "arrayBuffer" });
  if (!res || res.value == null) return null;
  const meta = res.metadata || {};
  const chunks = Number(meta.chunks || 0);
  if (chunks > 0) {
    const parts = [];
    let total = 0;
    for (let i = 0; i < chunks; i++) {
      const part = await env.SITE_FILES.get(key + ".__part" + i, { type: "arrayBuffer" });
      if (!part) return null;
      parts.push(new Uint8Array(part));
      total += part.byteLength;
    }
    const buf = new Uint8Array(total);
    let offset = 0;
    for (const p of parts) { buf.set(p, offset); offset += p.length; }
    return { body: buf, contentType: meta.contentType || "application/octet-stream", path: key };
  }
  return { body: new Uint8Array(res.value), contentType: meta.contentType || "application/octet-stream", path: key };
}

/** Parse a single RFC 9110 bytes range. Multiple ranges: first only (Safari/iOS). */
function parseByteRange(header, size) {
  if (!header) return null;
  const first = String(header).split(",")[0].trim();
  const m = /^bytes=(\d*)-(\d*)$/i.exec(first);
  if (!m) return { unsatisfiable: true };
  if (m[1] === "" && m[2] === "") return { unsatisfiable: true };
  let start, end;
  if (m[1] === "") {
    const suffix = Number(m[2]);
    if (!Number.isFinite(suffix) || suffix <= 0) return { unsatisfiable: true };
    start = Math.max(0, size - suffix);
    end = size - 1;
  } else {
    start = Number(m[1]);
    end = m[2] === "" ? size - 1 : Number(m[2]);
    if (!Number.isFinite(start) || !Number.isFinite(end)) return { unsatisfiable: true };
    if (end >= size) end = size - 1;
    if (start >= size || start > end) return { unsatisfiable: true };
  }
  return { start, end };
}

function respondFile(request, file) {
  const body = file.body instanceof Uint8Array ? file.body : new Uint8Array(file.body);
  const size = body.byteLength;
  const headers = headersFor(file.path, file.contentType);
  const rangeHeader = request.headers.get("Range");
  if (rangeHeader) {
    const range = parseByteRange(rangeHeader, size);
    if (!range || range.unsatisfiable) {
      headers["Content-Range"] = "bytes */" + size;
      headers["Content-Length"] = "0";
      return new Response(null, { status: 416, headers });
    }
    const slice = body.subarray(range.start, range.end + 1);
    headers["Content-Range"] = "bytes " + range.start + "-" + range.end + "/" + size;
    headers["Content-Length"] = String(slice.byteLength);
    const payload = request.method === "HEAD" ? null : slice;
    return new Response(payload, { status: 206, headers });
  }
  headers["Content-Length"] = String(size);
  const payload = request.method === "HEAD" ? null : body;
  return new Response(payload, { status: 200, headers });
}

export default {
  async fetch(request, env) {
    if (!env || !env.SITE_FILES) {
      return new Response("Asset store is not bound", { status: 500, headers: SEC });
    }
    const url = new URL(request.url);
    for (const key of candidates(url.pathname)) {
      const file = await readKey(env, key);
      if (file) return respondFile(request, file);
    }
    const notFound = await readKey(env, "/404.html");
    if (notFound) {
      return new Response(notFound.body, { status: 404, headers: headersFor("/404.html", notFound.contentType) });
    }
    return new Response("Not Found", { status: 404, headers: SEC });
  }
};
