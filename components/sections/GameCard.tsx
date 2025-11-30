import Link from "next/link";
import Image from "next/image";

export default function GameCard({
    title,
    image,
    className,
    bgColor,
    slug,
  }: {
    title: string;
    image: string;
    className?: string;
    bgColor?: string;
    slug: string;
  }) {
    return (
      <div className={`rounded-2xl border border-neutral-300 overflow-hidden bg-white shadow-md ${className}`}>
        <Link href={`/games/${slug}`} className="block">
          <div className={`h-44 sm:h-52 p-4 grid place-items-center text-center ${bgColor? bgColor : "bg-neutral-50"}`}>
            <Image src={image} alt={title} width={72} height={72} className="rounded" />
            <h3 className="mt-3 font-montserrat font-extrabold text-xl leading-tight">{title}</h3>
          </div>
        </Link>
        <div className="p-4 border-t border-neutral-200">
          <div className="flex flex-col gap-2">
            <Link
              href={`/games/${slug}?mode=solo`}
              className="inline-flex justify-center rounded-full bg-black text-white px-4 py-2 text-sm font-semibold tracking-wide"
            >
              Solo Play
            </Link>
            <Link
              href={`/games/${title}?mode=multiplayer`}
              className="inline-flex justify-center rounded-full bg-black text-white px-4 py-2 text-sm font-semibold tracking-wide"
            >
              Play 1v1
            </Link>
          </div>
        </div>
      </div>
    );
  }