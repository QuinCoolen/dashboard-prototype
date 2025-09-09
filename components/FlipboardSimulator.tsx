import { useState, useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";
import { fontPatterns } from "../utils/flipboard";

interface FlipboardComponentProps {
  width?: number;
  height?: number;
  content: string;
  isPlaying?: boolean;
  FPS?: number;
}

export function FlipboardComponent({
  width = 84,
  height = 24,
  content,
  isPlaying = true,
  FPS = 15,
}: FlipboardComponentProps) {
  const [matrix, setMatrix] = useState<boolean[][]>([]);
  const [scrollOffset, setScrollOffset] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const newMatrix = Array(height)
      .fill(null)
      .map(() => Array(width).fill(false));
    setMatrix(newMatrix);
  }, [width, height]);

  const textToMatrix = (text: string, offsetX = 0) => {
    const newMatrix = Array(height)
      .fill(null)
      .map(() => Array(width).fill(false));

    let currentX = offsetX;
    const startY = Math.floor((height - 7) / 2);

    for (const char of text.toUpperCase()) {
      const pattern = fontPatterns[char] || fontPatterns[" "];

      for (let y = 0; y < pattern.length && startY + y < height; y++) {
        for (let x = 0; x < pattern[y].length; x++) {
          const matrixX = currentX + x;
          const matrixY = startY + y;

          if (
            matrixX >= 0 &&
            matrixX < width &&
            matrixY >= 0 &&
            matrixY < height
          ) {
            newMatrix[matrixY][matrixX] = pattern[y][x];
          }
        }
      }
      currentX += 6;
    }

    return newMatrix;
  };

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setScrollOffset((prev) => {
          const newOffset = prev - 1;
          const textWidth = content.length * 6;
          return newOffset < -textWidth ? width : newOffset;
        });
      }, 1000 / FPS);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, content, width]);

  useEffect(() => {
    const newMatrix = textToMatrix(content, scrollOffset);
    setMatrix(newMatrix);
  }, [content, scrollOffset, width, height]);

  return (
    <Card className="p-16">
      <div className="flex flex-col items-center space-y-4">
        <div className="text-sm font-mono text-primary">
          LED Matrix Display ({width}×{height}) -{" "}
          {isPlaying ? "LIVE" : "PAUSED"}
        </div>

        <div
          className="grid gap-[1px] bg-gray-900 p-2 rounded"
          style={{
            gridTemplateColumns: `repeat(${width}, 1fr)`,
            aspectRatio: `${width}/${height}`,
          }}
        >
          {matrix.map((row, y) =>
            row.map((pixel, x) => (
              <div
                key={`${x}-${y}`}
                className={`w-1 h-1 rounded-full transition-all duration-75 ${
                  pixel
                    ? "bg-gray-50 shadow-sm shadow-green-400/50"
                    : "bg-gray-800"
                }`}
              />
            ))
          )}
        </div>

        <div className="text-xs text-muted-foreground font-mono">
          Refresh Rate: {FPS} FPS | Colors: Monochrome
        </div>
      </div>
    </Card>
  );
}
