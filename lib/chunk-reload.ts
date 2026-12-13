// A script file that failed to arrive: a dropped connection on a flaky
// network, or a tab left open across a new deploy whose old files are gone.
const CHUNK_ERROR = /ChunkLoadError|Loading (CSS )?chunk [\w-]+ failed|Failed to fetch dynamically imported module|Importing a module script failed/i;
const RELOAD_KEY = 're-chunk-reload';

/** For the error pages: when the error was a missing script file, reload the
    page once, since a fresh load fetches the current files. Remembers the page
    it reloaded, so a reload that fails the same way can't loop. */
export function reloadOnChunkError(error: { name?: string; message?: string } | undefined): void {
  if (!CHUNK_ERROR.test(`${error?.name} ${error?.message}`)) return;
  try {
    if (sessionStorage.getItem(RELOAD_KEY) === location.pathname) return;
    sessionStorage.setItem(RELOAD_KEY, location.pathname);
  } catch { return; }
  location.reload();
}
