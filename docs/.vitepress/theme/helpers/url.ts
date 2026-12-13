/**
 * Go to a page, with an optional query parameter.
 *
 * Sets `window.location.href`, so the browser loads the page fully. When `paramName` is empty,
 * it goes to `url` with no query string.
 */
export function goToLink(url: string, paramName: string, paramValue: string) {
  if (paramName) {
    window.location.href = url + "?" + paramName + "=" + paramValue;
  } else {
    window.location.href = url;
  }
}
