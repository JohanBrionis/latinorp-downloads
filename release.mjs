export const REPO = 'JohanBrionis/latinorp-downloads';
export const RELEASE_URL = `https://api.github.com/repos/${REPO}/releases/latest`;

export function parseRelease(release) {
  if (!release || release.draft || release.prerelease) throw Error('No hay una publicación vigente.');
  const match = String(release.body || '').match(/```json\s*\n([\s\S]*?)\n```/);
  if (!match) throw Error('La publicación no tiene metadatos verificables.');
  const meta = JSON.parse(match[1]);
  if (meta.schemaVersion !== 1 || meta.simulated !== true || !Number.isSafeInteger(meta.versionCode) || meta.versionCode < 1 || meta.versionName !== `0.1.${meta.versionCode}-demo` || release.tag_name !== `demo-v0.1.${meta.versionCode}` || !/^[a-f0-9]{64}$/.test(meta.sha256 || '')) throw Error('Metadatos de simulación no válidos.');
  const name = `LatinoRP-DEMO-${meta.versionCode}-NO-INSTALABLE.apk`;
  const asset = release.assets?.find(a => a.name === name && a.state === 'uploaded' && a.size === meta.sizeBytes);
  if (!asset || !Number.isSafeInteger(asset.size) || asset.size < 1) throw Error('Archivo de prueba no disponible.');
  const expected = `https://github.com/${REPO}/releases/download/${release.tag_name}/${name}`;
  if (asset.browser_download_url !== expected || (asset.digest && asset.digest !== `sha256:${meta.sha256}`)) throw Error('No coincide la integridad del archivo.');
  return Object.freeze({...meta, downloadUrl: expected, tag: release.tag_name, publishedAt: release.published_at});
}

// Solo un simulador: no concede acceso a ningún servidor real.
export function evaluateDemoClient(installed, release) {
  if (!release?.simulated) return {state:'unavailable', title:'No pudimos verificar la versión', detail:'Reintenta cuando la publicación esté disponible.', action:'Reintentar'};
  if (installed === null) return {state:'install', title:'Juego no instalado', detail:'Descarga el archivo simulado desde esta página.', action:'Descargar demo'};
  if (!Number.isSafeInteger(installed) || installed < 1 || installed > release.versionCode) return {state:'unknown', title:'Versión no reconocida', detail:'Consulta la versión vigente y vuelve a verificar.', action:'Ver versión vigente'};
  if (installed < release.versionCode) return {state:'update', title:'Actualización requerida', detail:`Tu versión ${installed} no coincide con la vigente (${release.versionCode}).`, action:'Actualizar demo'};
  return {state:'ready', title:'Versión vigente', detail:'La comprobación simulada fue correcta. No conecta con el servidor real.', action:'Simular entrada'};
}
