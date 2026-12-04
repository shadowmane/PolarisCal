// Which operating system PolarisCal is running on, for wording and options that differ
// (Windows sign-in to SQL Server, network share paths, the region setting's name).

/** Windows (WebView2's user agent names it); otherwise Linux (WebKitGTK). */
export const onWindows = typeof navigator !== "undefined" && /Windows/i.test(navigator.userAgent);

/** An example network folder everyone can reach with the same path. */
export const EXAMPLE_SHARE = onWindows ? String.raw`\\server\share\PolarisCal` : "/mnt/polariscal";

/** Joins a file name onto `EXAMPLE_SHARE` with this system's separator. */
export function exampleShareFile(name: string): string {
  return `${EXAMPLE_SHARE}${onWindows ? "\\" : "/"}${name}`;
}
