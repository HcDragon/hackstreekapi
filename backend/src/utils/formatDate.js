export function formatDate(dateString) {
  const date = new Date(dateString);

  if (isNaN(date.getTime())) {
    return 'Invalid Date';  // Or 'N/A', or any fallback string
  }

  return date.toLocaleString();
}