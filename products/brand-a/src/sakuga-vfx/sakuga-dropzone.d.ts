import type { DetailedHTMLProps, HTMLAttributes } from 'react';

// <sakuga-dropzone> is defined by public/dropzone.js (loaded with a plain script tag).
declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'sakuga-dropzone': DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
        label?: string;
        accept?: string;
      };
    }
  }
}
