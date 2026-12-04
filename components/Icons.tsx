const PATHS = {
  search: "M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13ZM15.5 15.5 20 20",
  account: "M12 4.5a3.75 3.75 0 1 1 0 7.5 3.75 3.75 0 0 1 0-7.5ZM4.75 20c.5-3.6 3.5-5.5 7.25-5.5s6.75 1.9 7.25 5.5",
  bag: "M5.5 8h13l-.9 12H6.4L5.5 8ZM9 10V7a3 3 0 0 1 6 0v3",
  heart: "M12 19.5s-7.5-4.4-7.5-9.7A4 4 0 0 1 12 7.6a4 4 0 0 1 7.5 2.200c0 5.300-7.500 9.700-7.500 9.700Z",
  menu: "M4 8h16M4 16h16",
  close: "M6 6l12 12M18 6 6 18",
  chevron: "M7 10l5 5 5-5",
  left: "M14 6l-6 6 6 6",
  right: "M10 6l6 6-6 6",
  arrow: "M5 12h14M13 6l6 6-6 6",
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  filter: "M4 7h16M7 12h10M10 17h4",
  eye: "M2.5 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12ZM12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z",
  // the three craft pillars
  hand: "M8 12V6a1.5 1.5 0 0 1 3 0v4-6a1.5 1.5 0 0 1 3 0v6-4.500a1.500 1.500 0 0 1 3 0V14c0 4-2.500 6.500-6 6.500-3 0-4-1.500-6.500-5.500-1-1.800 1.200-3 2.500-1L8 15",
  leaf: "M5 19C4 10 10 4.500 20 4c0 9-5 15-14 14M5 20c3-6 6-9 11-12",
  flame: "M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-2.500 1.500-4.500 2.500-5.500.5 1.500 1 2 2 2.500C10 8 10.500 5 12 3Z",
};

export type IconName = keyof typeof PATHS;

export default function Icon({ name, size = 22, filled }: { name: IconName; size?: number; filled?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}
