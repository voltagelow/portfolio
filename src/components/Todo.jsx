export const isTodo = (value) => typeof value === "string" && value.trim().startsWith("TODO");

// Shows TODO placeholders highlighted in development and hides them in
// production builds, so unfinished copy never ships to visitors.
export function TodoText({ value, as: Tag = "span", className = "" }) {
  if (!isTodo(value)) return <Tag className={className}>{value}</Tag>;
  if (!import.meta.env.DEV) return null;
  return <Tag className={`${className} todo`.trim()}>{value}</Tag>;
}
