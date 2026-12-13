/**
 * Formatting time
 *
 * @param date time to format
 * @returns Formatted time in YYYY/MM/dd AM hh:mm
 */
export function formatDate(date: string) {
  const formatDate = new Date(date);
  return formatDate.toLocaleString("en", {
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
  });
}
