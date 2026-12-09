const files = import.meta.glob('./svg/*.svg', { eager: true, query: '?raw', import: 'default' }) as Record<string, string>;

export const icons: Record<string, string> = Object.fromEntries(
  Object.entries(files).map(([path, svg]) => [path.slice('./svg/'.length, -'.svg'.length), svg]),
);

export function Icon({ name, size = 24 }: { name: string; size?: number }) {
  const svg = (icons[name] ?? '').replace(/<svg[^>]*>/, (tag) =>
    tag.replace(/\s(width|height)="[^"]*"/g, '').replace('<svg', '<svg width="' + size + '" height="' + size + '"'),
  );
  return <span aria-hidden style={{ display: 'inline-flex' }} dangerouslySetInnerHTML={{ __html: svg }} />;
}
