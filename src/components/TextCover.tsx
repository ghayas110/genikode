/** Cover for private systems that have no public screen to show. Fills its positioned parent. */
export default function TextCover({ text, large = false }: { text: string; large?: boolean }) {
  return (
    <span className="absolute inset-0 flex items-end bg-brand p-6 text-onbrand md:p-8">
      <span
        className={`max-w-[18ch] text-balance font-semibold leading-tight tracking-tight ${large ? "text-3xl md:text-6xl" : "text-2xl md:text-[1.75rem]"}`}
      >
        {text}
      </span>
    </span>
  );
}
