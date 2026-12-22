// Упрощённый пример: IP хешируется, лимит проверяется функцией в БД.
type Db = {
  rpc(name: string, args: Record<string, string>): PromiseLike<{ data: unknown; error: unknown }>;
};

async function sha256(value: string): Promise<string> {
  const buffer = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(buffer), (b) => b.toString(16).padStart(2, "0")).join("");
}

export async function isAllowed(db: Db, ip: string): Promise<boolean> {
  const { data, error } = await db.rpc("check_ai_rate_limit_ip", { p_ip_hash: await sha256(ip) });
  // fail-closed: при ошибке запрос не пропускается
  return !error && data !== false;
}
