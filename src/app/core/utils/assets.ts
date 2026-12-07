import { localAssetPaths } from './local-assets';

/** Sirve los recursos migrados desde el mismo dominio. */
const LEGACY_ASSETS = 'https://raw.githubusercontent.com/jpumaricradgjdgp-cyber/nayeli-smoda_herramientas_de_desarrollo/main/frontend/public/img/';

export function asset(path: string): string {
  const encoded = path.split('/').map(encodeURIComponent).join('/');
  return (localAssetPaths.has(path) ? '/img/' : LEGACY_ASSETS) + encoded;
}
