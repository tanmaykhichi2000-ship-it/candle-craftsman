/*
  Free workshop photography, hot-linked from Unsplash (Unsplash License).
  Stand-ins until the house has its own atelier shoot.
*/
export const PHOTOS = {
  throw: "photo-1611013621103-91e10668a120",
  wick: "photo-1794560777220-137bb7a5562b",
  pour: "photo-1788537404964-cfa2d4d21fed",
} as const;

export const unsplash = (id: string) => `https://images.unsplash.com/${id}`;

/** Let Unsplash's own CDN do the resizing, so no request waits on our server. */
export const unsplashLoader = ({ src, width, quality }: { src: string; width: number; quality?: number }) =>
  `${src}?auto=format&fit=crop&w=${width}&q=${quality ?? 75}`;
