declare module 'simplelightbox' {
  export interface SimpleLightboxOptions {
    captions?: boolean;
    captionsData?: 'alt' | 'title' | 'data-title';
    captionDelay?: number;
    captionPosition?: 'bottom' | 'top';
    loop?: boolean;
    nav?: boolean;
    close?: boolean;
  }

  export default class SimpleLightbox {
    constructor(selector: string, options?: SimpleLightboxOptions);
    refresh(): void;
    destroy(): void;
    on(event: string, callback: () => void): void;
  }
}