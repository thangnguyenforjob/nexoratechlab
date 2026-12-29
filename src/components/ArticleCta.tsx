export default function ArticleCta({ label, url }: { label: string; url: string }) {
  return (
    <>
      <a className="btn" href={url} target="_blank" rel="noopener noreferrer sponsored">
        {label}
      </a>
      <p className="note">Affiliate link. We may earn a commission if you buy, at no extra cost to you.</p>
    </>
  );
}
