export function formatPrice(value: number): string {
  return `$${value.toFixed(2)}`;
}

export function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function estimatedDelivery(): string {
  const date = new Date();
  date.setMinutes(date.getMinutes() + 45);
  return date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
}
