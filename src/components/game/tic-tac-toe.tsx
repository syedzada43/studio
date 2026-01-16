"use client";

import * as React from "react";
import { Circle, RotateCcw, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

type Player = "X" | "O";
type SquareValue = Player | null;

const Square = ({
  value,
  onClick,
  isWinning,
}: {
  value: SquareValue;
  onClick: () => void;
  isWinning: boolean;
}) => {
  const icon =
    value === "X" ? (
      <X className="h-12 w-12 text-primary sm:h-16 sm:w-16" />
    ) : (
      <Circle className="h-12 w-12 text-accent sm:h-16 sm:w-16" />
    );

  return (
    <button
      onClick={onClick}
      disabled={!!value}
      aria-label={`Square ${
        value ? `with value ${value}` : "is empty"
      }`}
      className={cn(
        "flex aspect-square items-center justify-center rounded-lg bg-card shadow-sm transition-all duration-300",
        "disabled:cursor-not-allowed",
        !value && "hover:bg-secondary/70",
        "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background",
        isWinning && "bg-accent/20 scale-105"
      )}
    >
      {value && (
        <div className="animate-in fade-in zoom-in-75 duration-300">{icon}</div>
      )}
    </button>
  );
};

const calculateWinner = (
  squares: SquareValue[]
): { winner: Player; line: number[] } | null => {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a] as Player, line: lines[i] };
    }
  }
  return null;
};

export function TicTacToe() {
  const [board, setBoard] = React.useState<SquareValue[]>(Array(9).fill(null));
  const [xIsNext, setXIsNext] = React.useState(true);

  const winnerInfo = calculateWinner(board);
  const winner = winnerInfo?.winner;
  const isDraw = !winner && board.every(Boolean);

  const handleClick = (i: number) => {
    if (winner || board[i]) {
      return;
    }
    const nextBoard = board.slice();
    nextBoard[i] = xIsNext ? "X" : "O";
    setBoard(nextBoard);
    setXIsNext(!xIsNext);
  };

  const handleReset = () => {
    setBoard(Array(9).fill(null));
    setXIsNext(true);
  };

  let status;
  if (winner) {
    status = `Winner: Player ${winner}!`;
  } else if (isDraw) {
    status = "It's a draw!";
  } else {
    status = `Next player: ${xIsNext ? "X" : "O"}`;
  }

  return (
    <Card className="w-full max-w-sm sm:max-w-md mx-auto shadow-2xl bg-card/80 backdrop-blur-sm">
      <CardHeader className="text-center">
        <CardTitle className="text-4xl font-headline tracking-wider">
          Tac Nifty Toe
        </CardTitle>
        <CardDescription className="text-lg pt-2">{status}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 gap-3">
          {board.map((square, i) => (
            <Square
              key={i}
              value={square}
              onClick={() => handleClick(i)}
              isWinning={!!winnerInfo && winnerInfo.line.includes(i)}
            />
          ))}
        </div>
      </CardContent>
      <CardFooter>
        <Button onClick={handleReset} className="w-full" variant="secondary">
          <RotateCcw className="mr-2 h-4 w-4" />
          New Game
        </Button>
      </CardFooter>
    </Card>
  );
}
