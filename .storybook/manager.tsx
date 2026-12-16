import '@fontsource/lexend-deca/400.css';
import '@fontsource/lexend-deca/500.css';
import '@fontsource/lexend-deca/600.css';
import '@fontsource/lexend-deca/700.css';
import React, { useEffect, useState } from 'react';
import { addons, types, useStorybookState, type API } from 'storybook/manager-api';
import { Select } from 'storybook/internal/components';
import { create } from 'storybook/theming';
import { BookIcon, ComponentIcon, PaintBrushIcon } from '@storybook/icons';
import { products } from './products.ts';

const ROOT_ICONS: Record<string, typeof BookIcon> = {
  Guideline: BookIcon,
  Foundations: PaintBrushIcon,
  Components: ComponentIcon,
};

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'Design System của tôi',
    fontBase: '"Lexend Deca", sans-serif',
    colorPrimary: '#0768CF',
    colorSecondary: '#0768CF',
    appBg: '#F2F2F2', // nen sidebar mau xam (--light-gray-400)
  }),
  sidebar: {
    // Mac dinh thu gon cac nhom goc
    collapsedRoots: ['guideline', 'foundations', 'components'],
    // Icon o dau cac nhom goc (Guideline, Foundations, Components)
    renderLabel: (item: { type: string; name: string }) => {
      const Icon = item.type === 'root' ? ROOT_ICONS[item.name] : undefined;
      if (!Icon) return undefined;
      return (
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <Icon size={14} />
          {item.name}
        </span>
      );
    },
  },
});

// Bo icon o cac node con: nhom con chi con mui ten mo/dong, trang va story khong co icon
const hideChildIcons = document.createElement('style');
hideChildIcons.textContent = `
  /* Tieu de nhom goc: chu in hoa, cung mau chu voi cac muc con */
  [data-sticky-item-id="guideline"], [data-sticky-item-id="guideline"] *,
  [data-sticky-item-id="foundations"], [data-sticky-item-id="foundations"] *,
  [data-sticky-item-id="components"], [data-sticky-item-id="components"] *,
  .sidebar-subheading, .sidebar-subheading * { color: #2E3338 !important; text-transform: uppercase; }
  .sidebar-item .static-only { display: none !important; }
  .sidebar-item .hover-only { display: inline-flex !important; }
  .sidebar-item[data-nodetype="document"] svg[viewBox="0 0 14 14"],
  .sidebar-item[data-nodetype="story"] svg[viewBox="0 0 14 14"],
  .sidebar-item[data-nodetype="test"] svg[viewBox="0 0 14 14"] { display: none !important; }
`;
document.head.appendChild(hideChildIcons);

// Dropdown chon Storybook tren thanh cong cu: chi hien sidebar cua Storybook dang chon.
const ADDON_ID = 'design-system/product-switcher';
const STORAGE_KEY = 'ds-selected-product';
const options = [
  { value: 'core', title: 'His - PhenikaaX' },
  ...Object.entries(products).map(([value, { title }]) => ({ value, title })),
];

// Story thuoc san pham nao: dua vao duong dan file (products/<ten>/...), con lai la design system chung
const productOf = (importPath = '') => importPath.match(/products\/([^/]+)\//)?.[1] ?? 'core';

const applyFilter = (api: API, selected: string) => {
  api.setFilter(ADDON_ID, (item: { importPath?: string }) => productOf(item.importPath) === selected);

  // An han cac nhom trong ("No stories found") cua Storybook khong duoc chon
  const title = options.find((o) => o.value === selected)?.title ?? '';
  let style = document.getElementById(ADDON_ID);
  if (!style) {
    style = document.createElement('style');
    style.id = ADDON_ID;
    document.head.appendChild(style);
  }
  style.textContent =
    selected === 'core'
      ? '[data-testid="sidebar-scroll-area"] > div[data-title], [data-testid="sidebar-scroll-area"] > div:has(> button[data-action="collapse-ref"]) { display: none; }'
      : `[data-testid="sidebar-scroll-area"] > div:not([data-title="${title}"]) { display: none; }`;
};

// Mo trang dau tien cua Storybook vua chon
const openFirstPage = (api: API, selected: string) => {
  const index = selected === 'core' ? api.getState().index : api.getRefs()[selected]?.index;
  const first = Object.values(index ?? {}).find((e: any) => e.type === 'docs' || e.type === 'story') as any;
  if (!first) return;
  const id = selected === 'core' ? first.id : `${selected}_${first.id}`;
  api.navigateUrl(`?path=/${first.type === 'docs' ? 'docs' : 'story'}/${id}`, {});
};

function ProductSwitcher({ api }: { api: API }) {
  const [selected, setSelected] = useState(() => localStorage.getItem(STORAGE_KEY) || 'core');

  useEffect(() => {
    applyFilter(api, selected);
  }, [api, selected]);

  // Mo story qua link truc tiep: dropdown tu doi theo Storybook cua trang dang xem
  const { storyId = '', refId } = useStorybookState() as { storyId?: string; refId?: string };
  useEffect(() => {
    if (!storyId) return;
    const current = refId && options.some((o) => o.value === refId) ? refId : 'core';
    if (current !== selected) {
      localStorage.setItem(STORAGE_KEY, current);
      setSelected(current);
    }
  }, [storyId, refId]);

  return (
    <Select
      ariaLabel="Storybook"
      padding="small"
      key={selected}
      defaultOptions={selected}
      options={options}
      onSelect={(value) => {
        const next = String(value);
        localStorage.setItem(STORAGE_KEY, next);
        setSelected(next);
        openFirstPage(api, next);
      }}
    >
      Storybook
    </Select>
  );
}

addons.register(ADDON_ID, (api) => {
  addons.add(ADDON_ID, {
    type: types.TOOL,
    title: 'Chọn Storybook',
    render: () => <ProductSwitcher api={api} />,
  });
});
