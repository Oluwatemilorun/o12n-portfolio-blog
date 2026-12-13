/**
 * Jump to the specified link
 */
export function goToLink(url: string, paramName: string, paramValue: string) {
  if (paramName) {
    window.location.href = url + "?" + paramName + "=" + paramValue;
  } else {
    window.location.href = url;
  }
}
