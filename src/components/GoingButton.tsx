export default function GoingButton({ slug, end }: { slug: string; end: Date }) {
  const past = new Date(end) < new Date();
  return (
    <div className="my-2 flex items-center gap-3" data-going={slug} data-past={past ? "1" : undefined}>
      {!past && (
        <button type="button" className="rounded border border-current px-4 py-1 text-sm hover:text-skin-accent disabled:opacity-50">
          cj varau
        </button>
      )}
      <span className="text-sm italic opacity-80" />
    </div>
  );
}