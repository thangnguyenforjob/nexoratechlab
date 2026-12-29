const paths = {
  search: "M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm2.5 9.5-4.4-4.4",
  menu: "M4 8h16M4 16h16",
  close: "m6 6 12 12M18 6 6 18",
  chevron: "m7 10 5 5 5-5",
};

export default function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
