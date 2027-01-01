export default function BulletList({ items }: { items: readonly string[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="list-disc space-y-2 pl-5 text-silver">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
