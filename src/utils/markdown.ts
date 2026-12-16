export function formatText(text: string): string {
  if (!text) return ''
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-fg">$1</strong>')
    .replace(/==(.*?)==/g, '<mark class="mark">$1</mark>')
}
