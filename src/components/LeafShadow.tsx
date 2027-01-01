/** Soft foliage shadow behind the introduction. Decorative only. */
export default function LeafShadow() {
  return (
    <span
      aria-hidden="true"
      className="absolute -top-[1.125rem] -left-[1.375rem] -z-10 h-[12.875rem] w-[18.25rem] bg-(image:--bg-leaves) bg-size-[100%_100%]"
    />
  );
}
