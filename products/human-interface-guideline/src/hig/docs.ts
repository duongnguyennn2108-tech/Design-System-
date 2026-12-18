import guidance from './guidance.json';

type Entry = { skill: string; md: string; url: string };
const g = guidance as Record<string, Entry>;

/** Mo ta trang docs cua component: huong dan rut gon tu Apple HIG + link trang goc. */
export function higDocs(topic: string, intro = '') {
  const e = g[topic];
  const body = e ? `${e.md}\n\n[Xem trang gốc trên Apple HIG](${e.url})` : '';
  return { docs: { description: { component: [intro, '### Hướng dẫn từ Apple HIG', body].filter(Boolean).join('\n\n') } } };
}

export function higGuidance(topic: string) {
  return g[topic];
}
