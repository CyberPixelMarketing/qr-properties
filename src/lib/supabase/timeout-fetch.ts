/**
 * fetch with a hard timeout, so a slow or paused Supabase project makes requests
 * fail fast instead of hanging the page (or Vercel's middleware) until it times out.
 * Written with a plain AbortController so it runs in both the Edge and Node runtimes.
 */
export function timeoutFetch(ms: number): typeof fetch {
  return async (input, init) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(new Error(`Supabase request timed out after ${ms}ms`)), ms);
    const outer = init?.signal;
    const onAbort = () => controller.abort(outer?.reason);
    if (outer) {
      if (outer.aborted) controller.abort(outer.reason);
      else outer.addEventListener("abort", onAbort, { once: true });
    }
    try {
      return await fetch(input, { ...init, signal: controller.signal });
    } finally {
      clearTimeout(timer);
      outer?.removeEventListener("abort", onAbort);
    }
  };
}
