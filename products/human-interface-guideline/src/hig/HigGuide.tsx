import React from 'react';
import { Markdown } from '@storybook/addon-docs/blocks';
import { higGuidance } from './docs';

/** Hien huong dan rut gon tu Apple HIG cho mot chu de, kem link trang goc. */
export function HigGuide({ topic, heading = true }: { topic: string; heading?: boolean }) {
  const g = higGuidance(topic);
  if (!g) return null;
  return (
    <section style={{ marginBottom: 32 }}>
      {heading && <h3 id={topic.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}>{topic}</h3>}
      <Markdown>{g.md}</Markdown>
      {g.url && (
        <p>
          <a href={g.url} target="_blank" rel="noreferrer">
            Xem trang gốc trên Apple HIG ↗
          </a>
        </p>
      )}
    </section>
  );
}

/** Danh sach chu de cua mot nhom (skill), theo dung thu tu trong tai lieu. */
export function HigGroup({ topics }: { topics: string[] }) {
  return (
    <>
      {topics.map((t) => (
        <HigGuide key={t} topic={t} />
      ))}
    </>
  );
}
