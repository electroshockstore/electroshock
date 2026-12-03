export function pick(obj, ...paths) {
  for (const path of paths) {
    const keys = path.split('.');
    let cur = obj;
    for (const k of keys) {
      if (cur == null) break;
      cur = cur[k];
    }
    if (cur != null && cur !== '') return cur;
  }
  return null;
}

export function norm(val) {
  return val != null ? String(val).trim().toUpperCase() : null;
}

export function extractInt(val) {
  if (val == null) return null;
  const m = String(val).match(/(\d+)/);
  return m ? parseInt(m[1], 10) : null;
}
