"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { MiniArticle } from "./ArticleCard";
import { useRouter, useSearchParams } from "next/navigation";

export type FeaturedSlide = {
  src: string;
  alt: string;
};

export default function FeaturedArticle({
  title,
  dek,
  slides,
  href,
  miniArticles,
  category,
}: {
  title: string;
  dek: string;
  slides: FeaturedSlide[];
  href: string;
  miniArticles: MiniArticle[];
  category: string;
}) {
  const [index, setIndex] = useState(0);
  const router = useRouter();

  useEffect(() => {
    if (slides.length <= 1) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 4000);
    return () => clearInterval(id);
  }, [slides.length]);

  return (
    <section className="">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="md:col-span-1 justify-center items-center flex flex-col">
          <Link href={href} className="pb-4">
            <h2 className="font-serif font-bold leading-tight">{title}</h2>
            <p className="mt-3 text-sm text-neutral-700">{dek}</p>
          </Link> 
          {
            miniArticles.map((a) => (
              <Link href={{ pathname: `/news/${category}`, query: { url: href }}} key={a.title} className="w-full border-t border-black pt-4">
                <h2 className="font-serif font-bold leading-tight">{a.title}</h2>
                <p className="mt-3 text-sm text-neutral-700">{a.summary}</p>
              </Link> 
            ))
          }
        </div>
        <div className="relative md:col-span-2 overflow-hidden border border-neutral-300">
          <Link href={href}>
            <Image
            key={slides[index]?.src}
            src={slides[index]?.src || ""}
            alt={slides[index]?.alt || "Slide"}
            width={1200}
            height={800}
            className="h-64 w-full object-cover md:h-80"
              priority
            />
          </Link>
          <div className="absolute inset-x-0 bottom-0 flex justify-center gap-2 p-3">
            {slides.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-2 w-2 rounded-full border border-black ${
                  i === index ? "bg-black" : "bg-white"
                }`}
              />  
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


