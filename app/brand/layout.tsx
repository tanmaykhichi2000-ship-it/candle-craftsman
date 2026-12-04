/* The brand book shares the store's typefaces and colour tokens (app/layout.tsx, app/globals.css). */
export default function BrandLayout({ children }: { children: React.ReactNode }) {
  return <div className="brandkit">{children}</div>;
}
