/**
 * `true` quando rodando num navegador comum (fora do CEF do FiveM).
 * Dentro do CEF existe `window.invokeNative`; no navegador, não.
 * @returns {boolean}
 */
export default function isBrowser() {
  return typeof window !== "undefined" && !window.invokeNative;
}
