export const REPOSITORY = 'FamHub-Library/FamHub-Installer';
export const RELEASES_URL = `https://github.com/${REPOSITORY}/releases`;
export function officialUrl(value, kind) {
  try { const u = new URL(value); return u.protocol === 'https:' && u.hostname === 'github.com' && !u.port && !u.username && !u.password && u.pathname.startsWith(`/${REPOSITORY}/releases/${kind}/`); } catch { return false; }
}
export function publishedReleases(data) {
  return Array.isArray(data) ? data.filter(r => r && r.draft === false && r.prerelease === false && officialUrl(r.html_url, 'tag')) : [];
}
export function installerFor(release) {
  if (!publishedReleases([release]).length) return null;
  const assets = Array.isArray(release.assets) ? release.assets : [];
  const ready = assets.filter(a => a.state === 'uploaded' && a.size > 0 && officialUrl(a.browser_download_url, 'download') && /^FamHub[_-].*\.(zip|exe|msi)$/i.test(a.name));
  // Prefer the current Revit target if a release offers several installers.
  return ready.find(a => /Revit2024/i.test(a.name)) || ready.find(a => /\.(exe|msi)$/i.test(a.name)) || ready[0] || null;
}
