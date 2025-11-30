import GameCard from "@/components/sections/GameCard";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const games = [
  { title: "Wordle", slug: "wordle", tagline: "Guess the word in 6 tries.", image: "/window.svg", bgColor: "bg-gray-50" },
  { title: "Connections", slug: "connections", tagline: "Group words by topic.", image: "/globe.svg", bgColor: "bg-purple-300" },
  { title: "Spelling Bee", slug: "spelling-bee", tagline: "Make words from letters.", image: "/vercel.svg", bgColor: "bg-yellow-300" },
  { title: "Sudoku", slug: "sudoku", tagline: "A logic number puzzle.", image: "/next.svg", bgColor: "bg-orange-400" },
  { title: "Wordle", slug: "wordle", tagline: "Guess the word in 6 tries.", image: "/window.svg", bgColor: "bg-green-400" },
];

export default function GamesPage() {
  const hero = games[0];
  const rest = games.slice(1);

  return (
    <div>
      <section className="h-[70vh] w-full gap-8 flex items-center justify-center bg-blue-500">
        <Button className="shadow-md shadow-black/20 hover:shadow-lg transition-shadow flex w-[15%] min-h-[60%] flex-col items-center justify-center rounded-lg bg-white px-10 py-12 text-center hover:bg-gray-100">
          <Image src="/globe.svg" alt="Featured" width={64} height={64} className="mx-auto" />
          <h2 className="mt-4 font-serif font-bold text-2xl leading-tight">The Mini</h2>
          <p className="mt-2 text-sm text-gray-600">
            {new Date().toLocaleDateString('en-US', { year: 'numeric', weekday: 'long', month: 'short', day: 'numeric' })}
          </p>
          <div className = "border-t border-gray-300 min-w-[100%] mt-2"></div>
          <p className="mt-2 text-sm text-gray-300">By John Doe</p>
        </Button>
        <Button className="shadow-md shadow-black/20 hover:shadow-lg transition-shadow flex w-[40%] min-h-[70%] flex-col items-center justify-center rounded-lg bg-white px-10 py-12 text-center hover:bg-gray-100">
          <Image src="/globe.svg" alt="Featured" width={64} height={64} className="mx-auto" />
          <h2 className="mt-4 font-serif font-bold text-2xl leading-tight">The Crosswordddd</h2>
          <p className="mt-2 text-sm text-gray-600">
            {new Date().toLocaleDateString('en-US', { year: 'numeric', weekday: 'long', month: 'short', day: 'numeric' })}
          </p>
          <div className = "border-t border-gray-300 min-w-[100%] mt-2"></div>
        </Button>
        <Button className="shadow-md shadow-black/20 hover:shadow-lg transition-shadow flex w-[15%] min-h-[60%] flex-col items-center justify-center rounded-lg bg-white px-10 py-12 text-center hover:bg-gray-100">
          <Image src="/globe.svg" alt="Featured" width={64} height={64} className="mx-auto" />
          <h2 className="mt-4 font-serif font-bold text-2xl leading-tight">The Mini</h2>
          <p className="mt-2 text-sm text-gray-600">
            {new Date().toLocaleDateString('en-US', { year: 'numeric', weekday: 'long', month: 'short', day: 'numeric' })}
          </p>
          <div className = "border-t border-gray-300 min-w-[100%] mt-2"></div>
          <p className="mt-2 text-sm text-gray-300">By John Doe</p>
        </Button>
      </section>

      <div className="mt-8 items-center justify-center flex flex-col">
        <h2 className="border-t border-black pt-4 font-serif font-bold text-2xl">More Games</h2>
        <div className="min-w-[70%] mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((g,i) => (
            <GameCard bgColor={g.bgColor} className="hover:scale-105 transition-all duration-300" key={i} title={g.title} slug={g.slug} image={g.image} />
          ))}
        </div>
      </div>

      
    </div>
  );
}