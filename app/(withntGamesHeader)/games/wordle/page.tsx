"use client";

import { useState, useEffect, useRef, Fragment, forwardRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { io, Socket } from "socket.io-client";
import { Menu, Lightbulb, HelpCircle, Settings, Delete as DeleteIcon } from "lucide-react";
import Link from "next/link";
import Sidebar from "../../../../components/accessories/gameleftbar";

export default function WordlePage() {
    const searchParams = useSearchParams();
    const mode = searchParams.get("mode");
    if (mode === "multiplayer") {
        return <WordleMultiplayer />;
    } else {
        return <WordleSingleplayer />;
    }
}

function WordleMultiplayer() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const mode = searchParams.get("mode");

    const [word, setWord] = useState("");
    const [guesses, setGuesses] = useState<string[]>([]);
    const [currentGuess, setCurrentGuess] = useState("");
    const [isGameOver, setIsGameOver] = useState(false);
    const [isGameWon, setIsGameWon] = useState(false);
    const [isGameLost, setIsGameLost] = useState(false);
    const [status, setStatus] = useState("");
    const socketRef = useRef<Socket | null>(null);  
    
    useEffect(() => {
        if (mode !== "multiplayer") return;
        const url = process.env.NEXT_PUBLIC_MM_URL || "http://localhost:4000";
        const socket = io(url, { withCredentials: true });
        socketRef.current = socket;
    
        socket.on("connect", () => {
          setStatus("Queueing…");
          socket.emit("joinQueue", { userId: "user-" + socket.id }); // replace with your real userId
        });
    
        socket.on("matchFound", ({ roomId, opponent }) => {
          setStatus(`Matched vs ${opponent}`);
          router.push(`/games/wordle/room?roomId=${encodeURIComponent(roomId)}`);
        });
    
        return () => {
          socket.emit("leaveQueue");
          socket.disconnect();
          socketRef.current = null;
        };
      }, [mode, router]);
    
      return <div>Queueing...</div>;
}

const ROWS = 6;
const COLS = 5;
const KEY_ROWS = ["Q W E R T Y U I O P", "A S D F G H J K L", "ENTER Z X C V B N M"];
const LETTERS = "QWERTYUIOPASDFGHJKLZXCVBNM";

function WordleSingleplayer() {
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isLightbulbOpen, setIsLightbulbOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSubscribeOpen, setIsSubscribeOpen] = useState(false);
  const [currentGuess, setCurrentGuess] = useState("");
  const [guesses, setGuesses] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [word, setWord] = useState("APPLE");
  //grid is the input, wordgrid is the elemnets
  const [grid, setGrid] = useState<string[][]>(Array.from({ length: ROWS }, () => Array(COLS).fill("")));
  const wordGrid = useRef<(HTMLDivElement | null)[][]>([])
  const keyboard = useRef<(HTMLButtonElement | null)[]>([])
  const [isGameWon, setIsGameWon] = useState(false);
  const [isGameLost, setIsGameLost] = useState(false);

  const handleLightbulbClick = () => {
    setIsLightbulbOpen(!isLightbulbOpen);
  };
  const handleHelpClick = () => {
    setIsHelpOpen(!isHelpOpen);
  };
  const handleSettingsClick = () => {
    setIsSettingsOpen(!isSettingsOpen);
  };
  const handleMenuClick = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  const handleSubscribeClick = () => {
    setIsSubscribeOpen(!isSubscribeOpen);
  };

  const handleLetter = (c:string) => {
    if (currentGuess.length === COLS || isGameWon || isGameLost) return;
    setCurrentGuess(currentGuess + c);
    const newGrid = grid
    newGrid[guesses][currentGuess.length] = c;
    setGrid(newGrid);
  };
  const handleBackspace = () => {
    setCurrentGuess(currentGuess.slice(0, -1));
    const newGrid = grid
    newGrid[guesses][currentGuess.length - 1] = "";
    setGrid(newGrid);
  };
  const handleEnter = () => {
    if (currentGuess === word) {
      setIsGameWon(true);
      setModalOpen(true);
    } else if (guesses === ROWS - 1) {
      setIsGameLost(true);
      setModalOpen(true);
    }

    for (let i = 0; i < currentGuess.length; i++) {
      if (currentGuess[i] === word[i]) {  
        wordGrid.current[guesses][i]?.classList.add("!bg-green-500");
        keyboard.current[LETTERS.indexOf(currentGuess[i])]?.classList.add("!bg-green-500");
      } else if (word.includes(currentGuess[i])) {
        wordGrid.current[guesses][i]?.classList.add("!bg-yellow-400");
        keyboard.current[LETTERS.indexOf(currentGuess[i])]?.classList.add("!bg-yellow-400");
      } else {
        wordGrid.current[guesses][i]?.classList.add("!bg-gray-400");
        keyboard.current[LETTERS.indexOf(currentGuess[i])]?.classList.add("!bg-gray-400");
      }
    }

    setCurrentGuess("");
    const newGrid = grid;
    newGrid[guesses] = currentGuess.split("");
    setGrid(newGrid);
    setGuesses(guesses + 1);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (/^[a-zA-Z]$/.test(e.key)) handleLetter(e.key.toUpperCase());
      else if (e.key === "Backspace") handleBackspace();
      else if (e.key === "Enter") handleEnter();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [handleLetter, handleBackspace, handleEnter]);
  
    return (
        <div>
          <Sidebar open={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
            <header className="flex h-16 items-center justify-between border-b border-neutral-200 px-3">
                <button onClick={() => setIsMenuOpen(true)} className="p-2 rounded hover:bg-neutral-100" aria-label="Menu">
                  <Menu className="h-full w-full"  />
                </button>
                
                <div className="flex items-center gap-1 h-full">
                    <button className="p-2 h-[70%] rounded hover:bg-neutral-100" aria-label="Lightbulb">
                        <Lightbulb className="h-full w-full" />
                    </button>
                    <button className="p-2 h-[70%] rounded hover:bg-neutral-100" aria-label="Help">
                        <HelpCircle className="h-full w-full" />
                    </button>
                    <button className="p-2 h-[70%] rounded hover:bg-neutral-100" aria-label="Settings">
                        <Settings className="h-full w-full" />
                    </button>
                    <button className="ml-1 h-[70%] rounded-4xl border border-black px-5 text-xs font-semibold hover:bg-neutral-800">
                        Subscribe to Games
                    </button>
                </div>
            </header>

            <main className="flex flex-1 items-center justify-center mt-2">
                <div className="max-w-[25%] w-full px-3">
                    <div className="grid grid-rows-6 gap-1">
                        {Array.from({ length: ROWS }).map((_, r) => (
                            <div key={r} className="grid grid-cols-5 gap-1">
                                {Array.from({ length: COLS }).map((_, c) => (
                                    <Slot
                                      letter={grid[r][c]}
                                      rowIndex={r}
                                      numGuesses={guesses}
                                      key={c}
                                      ref = {(el : HTMLDivElement) => {
                                        if (!wordGrid.current[r]) wordGrid.current[r] = [];
                                        wordGrid.current[r][c] = el;
                                      }}
                                    />
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </main>

            <div className="mb-2 mt-2 flex flex-col items-center gap-2 px-2">
                {
                  KEY_ROWS.map((row, index1) => (
                    <div key={index1} className="flex flex-row gap-1 justify-center items-center">
                      {
                          row.split(" ").map((k, index2) => {      
                            if (index1 === 2 && index2 === 7) {
                              return (
                                <Fragment key={k}> 
                                  <button ref={(el) =>{
                                    keyboard.current.push(el);
                                  }} type="button" className="h-16 min-w-12 rounded bg-neutral-200 px-2 text-sm font-semibold text-neutral-900">
                                    {k}
                                  </button>
                                  <button type="button" className="h-16 w-18 rounded bg-neutral-200 text-sm text-center font-semibold text-neutral-900 items-center justify-center flex">
                                    <DeleteIcon className="h-5 w-5" />
                                  </button>
                                </Fragment>
                              )
                            }
                            return (
                              <button ref={(el)=>{
                                keyboard.current.push(el);
                              }} key={k} type="button" className={`h-16 ${(index1 === 2 && index2 === 0) ? 'w-18' : 'min-w-12'} rounded bg-neutral-200 text-sm text-center font-semibold text-neutral-900`}>
                                {k}
                              </button>
                            )
                          })
                      }
                    </div>
                  ))  
                }
            </div>
            <Modal open={modalOpen} setOpen={setModalOpen} />
        </div>
    );
}

function Modal({
  open,
  setOpen,
  stats = [0, 0, 0, 0, 0, 0], // counts for guesses 1..6
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
  stats?: number[];
}) {
  const onShare = async () => {
    try {
      const text = `I beat Wordle!`;
      const url = window.location.href;
      if (navigator.share) await navigator.share({ title: "Wordle", text, url });
      else await navigator.clipboard.writeText(`${text} ${url}`);
    } catch {}
  };

  const max = Math.max(1, ...stats);

  return (
    <div
    className={`fixed inset-0 z-50 bg-white transition-opacity duration-200 ${
      open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
    }`}
  >
    <div className="relative mx-auto h-full w-full max-w-md px-4 flex flex-col overflow-y-auto">
      <button
        onClick={() => setOpen(false)}
        aria-label="Close"
        className="absolute h-10 w-10 right-4 top-4 rounded p-2 text-neutral-600 hover:bg-neutral-100"
      >
        X
      </button>

      <div className="flex flex-col min-h-full pt-16">
        <div className="text-2xl font-semibold text-center">CONGRATULATIONS!</div>
        <div className="mt-2 mb-2 text-xl font-semibold">GUESS DISTRIBUTION</div>

        <div className="flex-1">
          <div className="space-y-2">
            {stats.map((count, i) => {
              const pct = count === 0 ? 8 : Math.max(12, Math.round((count / max) * 100));
              return (
                <div key={i} className="flex items-center gap-2">
                  <span className="w-5 text-xs font-medium text-neutral-600">{i + 1}</span>
                  <div className="flex-1 bg-neutral-200" style={{ width: `${pct}%` }}>
                    {count}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="pt-4 mt-auto pb-6 flex justify-center">
          <button
            onClick={onShare}
            className="h-12 w-[50%] rounded-4xl bg-green-700 font-semibold text-white hover:bg-green-700"
          >
            Share
          </button>
        </div>
      </div>
    </div>
  </div>
  );
}

import { motion, Variants } from "framer-motion";

const flipVariants: Variants = {
  hidden: { rotateX: 0, transformPerspective: 800 },
  show: (i: number) => ({
    rotateX: [0, 90, 0],
    transition: {
      delay: i * 0.12,
      duration: 0.6,
      times: [0, 0.5, 1],
      ease: [0.42, 0, 0.58, 1], // easeInOut cubic-bezier
    },
  }),
};

function stateToBg(s?: "correct"|"present"|"absent") {
  if (s === "correct") return "bg-green-600 text-white border-green-700";
  if (s === "present") return "bg-yellow-500 text-white border-yellow-600";
  if (s === "absent")  return "bg-neutral-400 text-white border-neutral-500";
  return "bg-white text-neutral-900 border-neutral-300";
}

type SlotProps = {
  letter: string;
  states?: any[];
  rowIndex: number;
  numGuesses: number;
}

const Slot = forwardRef<HTMLDivElement, SlotProps>(({ letter, states, rowIndex, numGuesses }, ref) => {
  return (
        <motion.div
          variants={flipVariants}
          initial={false}
          animate={rowIndex === numGuesses ? "show" : "hidden"}
          className={`flex aspect-square place-items-center border items-center justify-center text-2xl font-bold will-change-transform ${stateToBg(states?.[rowIndex])}`}
          style={{ transformStyle: "preserve-3d" }}
          ref={ref}
        >
          {letter ?? ""}
        </motion.div>
  )
})