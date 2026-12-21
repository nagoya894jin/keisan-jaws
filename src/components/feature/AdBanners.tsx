interface AdBannersProps {
  /** config.js に貼った広告タグ。規約で改変できないので、そのままの形で表示する */
  tags: string[];
}

export default function AdBanners({ tags }: AdBannersProps) {
  if (tags.length === 0) return null;
  return (
    <div className="mt-6 flex flex-wrap items-center justify-center gap-5">
      {tags.map((tag) => (
        <div key={tag} className="w-fit max-w-full" dangerouslySetInnerHTML={{ __html: tag }} />
      ))}
    </div>
  );
}
