"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useEffect, useMemo, useRef, useState } from "react";
import { ScrollArea } from "@radix-ui/themes";
import { Settings } from "lucide-react";

export default function Mini({ params }: { params: { slug: string } }) {
  const [time, setTime] = useState(0);
  const [openFinishModal, setOpenFinishModal] = useState(false);
  const [board, setBoard] = useState<string[][]>([]);
  const [inputBoard, setInputBoard] = useState<string[][]>([]);
  const [acrossClues, setAcrossClues] = useState<string[]>([]);
  const [downClues, setDownClues] = useState<string[]>([]);
  const tiles = useRef<(HTMLDivElement | null)[][]>([]);
  const selectedTile = useRef<HTMLDivElement | null>(null);
  const selectedPosition = useRef<[number, number]>([0, 0]);
  const clicks = useRef(0);
  const boardRef = useRef<HTMLDivElement>(null);

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(time + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [time]);

  useEffect(() => {
    const fetchData = async () => {
      const params = new URLSearchParams({ gameId: 'mini' });
      const response = await fetch(`/api/game/single?${params.toString()}`);
      let data = await response.json();
      console.log(data);
      data = JSON.parse(data.response);
      setBoard(data.board);
      setInputBoard(data.board.map((row : string[]) => row.map(() => "")));
      setAcrossClues(data.acrossClues);
      setDownClues(data.downClues);
      };
    fetchData();
  }, []);

  const isAlpha = (k: string) => /^[a-z]$/i.test(k);
  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    console.log(e.key);
    if (isAlpha(e.key) && selectedTile.current !== null){
      const letter = e.key.toLocaleUpperCase()
      e.preventDefault();
      setInputBoard(inputBoard.map((row, rowIndex) => row.map((cell, cellIndex) => (cellIndex === selectedPosition.current[1] && rowIndex === selectedPosition.current[0]) ? letter : cell)));
      if (clicks.current === 0) {//row mode
        if (selectedPosition.current[1] !== board[0].length - 1 && board[selectedPosition.current[0]]?.[selectedPosition.current[1] + 1] !== null && board[selectedPosition.current[0]]?.[selectedPosition.current[1] + 1] !== "") {
          selectTile(selectedPosition.current[0], selectedPosition.current[1] + 1);
        }
      } else if (clicks.current === 1) { //col mode
        if (selectedPosition.current[0] !== board.length - 1 && board[selectedPosition.current[0] + 1]?.[selectedPosition.current[1]] !== null && board[selectedPosition.current[0] + 1]?.[selectedPosition.current[1]] !== "") {
            selectTile(selectedPosition.current[0] + 1, selectedPosition.current[1]);
        }
      }
      for (let r = 0; r < board.length; r++) {
        for (let c = 0; c < board[r].length; c++) {
          if (inputBoard[r][c] === "") {
            return;
          }
        }
      }
      setOpenFinishModal(true);
    } else if (e.key === "Backspace" && selectedTile.current !== null){
      if (inputBoard[selectedPosition.current[0]]?.[selectedPosition.current[1]] === "") {
        return
      }
      e.preventDefault();
      setInputBoard(inputBoard.map((row, rowIndex) => row.map((cell, cellIndex) => (cellIndex === selectedPosition.current[1] && rowIndex === selectedPosition.current[0]) ? "" : cell)));
      if (clicks.current === 0) {//row mode
        if (selectedPosition.current[1] !== 0 && board[selectedPosition.current[0]]?.[selectedPosition.current[1] - 1] !== null && board[selectedPosition.current[0]]?.[selectedPosition.current[1] - 1] !== "") {
          selectTile(selectedPosition.current[0], selectedPosition.current[1] - 1, true);
        }
      } else if (clicks.current === 1) { //col mode
        if (selectedPosition.current[0] !== 0 && board[selectedPosition.current[0] - 1]?.[selectedPosition.current[1]] !== null && board[selectedPosition.current[0] - 1]?.[selectedPosition.current[1]] !== "") {
            selectTile(selectedPosition.current[0] - 1, selectedPosition.current[1], true);
        }
      }
    }
  };

  const clearBoard = () => {
    setInputBoard(inputBoard.map((row, rowIndex) => row.map(() => "")));
    clicks.current = 0;
    selectedTile.current = null;
    selectedPosition.current = [0, 0];
    for (let r = 0; r < board.length; r++) {
      for (let c = 0; c < board[r].length; c++) {
        const t = tiles.current[r]?.[c];
        if (t) t.style.backgroundColor = "white";
      }
    }
  }

  const selectTile = (row: number, col: number, soft?: boolean) => {
    const tile = tiles.current[row]?.[col];
    if (!board[row]?.[col] || !tile) return;

    const rows = tiles.current.length;
    const cols = tiles.current[0]?.length ?? 0;

    if (tile !== selectedTile.current) {
      if (tile.style.backgroundColor === "lightblue") {
        selectedTile.current!.style.backgroundColor = "lightblue";
        selectedPosition.current = [row, col];
        selectedTile.current = tile;
        tile.style.backgroundColor = "yellow";
        return
      }
      selectedPosition.current = [row, col];
      if (clicks.current === 0) {//new row
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const t = tiles.current[r]?.[c];
            if (t && board[r]?.[c] !== null) t.style.backgroundColor = "white";
          }
        }
        selectedTile.current = tile;
        tile.style.backgroundColor = "yellow";
        for (let c = 0; c < cols; c++) {
          const t = tiles.current[row]?.[c];
          if (t && t !== tile && board[row]?.[c] !== null) t.style.backgroundColor = "lightblue";
        }
      } else {
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const t = tiles.current[r]?.[c];
            if (t && board[r]?.[c] !== null) t.style.backgroundColor = "white";
          }          
        }
        selectedTile.current = tile;
        tile.style.backgroundColor = "yellow";
        for (let c = 0; c < cols; c++) {
          const t = tiles.current[c]?.[col];
          if (t && t !== tile && board[c]?.[col] !== null) t.style.backgroundColor = "lightblue";
        }
        clicks.current = 1;
      }
    } else {
      if (soft) {
        return;
      }
      clicks.current++;
      if (clicks.current === 1) {
        for (let c = 0; c < cols; c++) {
          const t = tiles.current[row]?.[c];
          if (t && t !== tile && board[row]?.[c] !== null) t.style.backgroundColor = "white";
        }
        // Clear column
        for (let r = 0; r < rows; r++) {
          const t = tiles.current[r]?.[col];
          if (t && t !== tile && board[r]?.[col] !== null) t.style.backgroundColor = "lightblue";
        }
      } else {
        for (let r = 0; r < rows; r++) {
          const t = tiles.current[r]?.[col];
          if (t && t !== tile && board[r]?.[col] !== null) t.style.backgroundColor = "white";
        }
        tile.style.backgroundColor = "white";
        selectedTile.current = null;
        clicks.current = 0;
      }
    }
  }

  const computeClueNumbers = (b: (string | null)[][]) => {
    let n = 1;
    const rows = b.length;
    const cols = b[0]?.length ?? 0;
    const labels: string[][] = Array.from({ length: rows }, () => Array(cols).fill(""));
    const isWhite = (v: string | null) => v != null;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (!isWhite(b[r][c])) continue;
        const startsAcross = c === 0 || !isWhite(b[r][c - 1] ?? null);
        const startsDown = r === 0 || !isWhite(b[r - 1]?.[c] ?? null);
        if (startsAcross || startsDown) labels[r][c] = String(n++);
      }
    }
    return labels;
  };

  const numbers = useMemo(
    () => computeClueNumbers(board as unknown as (string | null)[][]),
    [board]
  );

  return (
    <main className="w-full px-4">
      <div className="pb-4 w-full pt-6 px-[60px]">
        <div className="flex items-baseline gap-3 text-4xl font-bold text-neutral-700">
          <div className="">The Mini Crossword</div>
          <h1 className="font-serif text-lg">{new Date().toLocaleDateString('en-US', { year: 'numeric', weekday: 'long', month: 'long', day: 'numeric' })}</h1>
        </div>
        <p className="text-sm text-neutral-700">By John Doe</p>
      </div>

      <div className="grid grid-cols-[auto_1fr_auto] items-center w-full border-b border-gray-300 border-t">
        <Settings className="w-6 h-6 ml-2"/>
        <p className="justify-self-center font-mono">{formatTime(time)}</p>
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={clearBoard}>Clear</Button>
          <Button variant="ghost">Reveal</Button>
          <Button variant="ghost">Check</Button>
        </div>
      </div>

    <div className="mx-auto grid grid-cols-2 gap-4 py-4">
      <div ref={boardRef} tabIndex={0} onKeyDown={onKeyDown} className="mx-auto border border-gray-300 flex flex-col">
        {board.map((row, rowIndex) => (
          <div key={rowIndex} className="flex flex-row">
            {row.map((cell, cellIndex) => (
              <div
                key={cellIndex}
                className={`relative h-20 w-20 aspect-square ${cell === null ? "bg-gray-200" : "bg-white"} border border-gray-300`}
                ref={(el) => {
                  if (!tiles.current[rowIndex]) tiles.current[rowIndex] = [];
                  tiles.current[rowIndex][cellIndex] = el;
                }}
                onClick={() => selectTile(rowIndex, cellIndex)}
              >
                {numbers[rowIndex][cellIndex]}
                <div className="absolute inset-0 text-4xl w-full h-full flex items-center justify-center">{inputBoard[rowIndex]?.[cellIndex] ?? ""}</div>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="flex flex-row gap-4">
        <ScrollArea className="w-1/2 flex flex-col">
          <div className="text-lg font-bold border-b border-gray-300">Across</div>
            {acrossClues.map((clue, clueIndex) => {
              return (
                <div key={clueIndex} className="flex flex-row text-lg">{`${clueIndex + 1}. ${clue}`}</div>
              );
            })}
        </ScrollArea>
        <ScrollArea className="w-1/2 flex flex-col">
          <div className="text-lg font-bold border-b border-gray-300">Down</div>
          <div className="flex flex-col">
            {downClues.map((clue, clueIndex) => {

              return (
                <div key={clueIndex} className="flex flex-row text-lg">{`${clueIndex + 1}. ${clue}`}</div>
              )
            })}
          </div>
        </ScrollArea>
      </div>
    </div>
    <Modal open={openFinishModal} setOpen={setOpenFinishModal} elapsed={formatTime(time)} />
    </main>
  );
}

function Modal({ open, setOpen, elapsed }: { open: boolean, setOpen: (open: boolean) => void, elapsed: string }) {
  const onShare = async () => {
    try {
      const text = `I beat the Mini in ${elapsed}!`;
      const url = window.location.href;
      if (navigator.share) {
        await navigator.share({ title: 'Mini Crossword', text, url });
      } else {
        await navigator.clipboard.writeText(`${text} ${url}`);
      }
    } catch {}
  };

  return (<div className={`fixed inset-0 z-50 grid place-items-center transition-opacity duration-200
    ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
    {/* Backdrop */}
    <div className="fixed inset-0 bg-black/50" onClick={() => setOpen(false)} />

        {/* Modal */}
      <div className={`relative z-10 w-full max-w-sm rounded-lg bg-white p-6 shadow-xl transition-all duration-200 min-h-[60vh] flex flex-col overflow-hidden
        ${open ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}>
      <div className="flex-1 flex flex-col items-center justify-center text-center gap-4">
        <img src="/Images/nytLogo.png" alt="Congrats" className="h-20 w-20 object-contain mx-auto" />
        <h3 className="text-2xl font-semibold">Congrats!</h3>
        <p className="text-sm text-neutral-700">You beat the Mini in <span className="font-mono font-semibold">{elapsed}</span>.</p>
        <Button onClick={onShare} className="mt-2 !rounded-sm px-6 bg-black text-white hover:bg-neutral-800">Share</Button>
      </div>

      <div className="mt-6 -mx-6 -mb-6 flex flex-row gap-2 justify-center items-center">
        <img src="/Images/nytLogo.png" alt="NYT" className="h-10 w-10 object-contain" />
        <Link href="/games" className="block">
          <Button className="w-full !rounded-none h-12 bg-yellow-300 hover:bg-yellow-400">Play Spelling Bee</Button>
        </Link>
      </div>
    </div>
  </div>
  )
}