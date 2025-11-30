import Image from "next/image";

export type MiniArticle = {
  title: string;
  summary: string;
};

export type Article = {
  title: string;
  summary: string;
  image: string;
};

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="grid grid-cols-3 gap-3 border-t border-black pt-4">
      <div className="col-span-1">
        <Image
          src={article.image}
          alt={article.title}
          width={400}
          height={300}
          className="h-24 w-full rounded border border-neutral-300 object-cover"
        />
      </div>
      <div className="col-span-2">
        <h3 className="font-serif text-xl leading-snug">{article.title}</h3>
        <p className="mt-1 text-sm text-neutral-700">{article.summary}</p>
      </div>
    </article>
  );
}


