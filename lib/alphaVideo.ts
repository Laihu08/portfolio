// True only where a VP9 WebM keeps its transparency: Chromium and Firefox outside iOS.
// Every iOS browser, including in-app ones (LinkedIn, Instagram…) and Chrome on iOS,
// runs on WebKit and draws the transparent area black, as does desktop Safari. Anything
// unrecognised gets the animated WebP, which is transparent everywhere.
export function supportsAlphaWebm(ua = navigator.userAgent, touchPoints = navigator.maxTouchPoints) {
  const ios = /iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && touchPoints > 1)
  return !ios && /(Chrome|Chromium|Firefox)\//.test(ua)
}
