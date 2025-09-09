import { useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";
import { fontPatterns } from "../utils/flipboard";

interface FlipboardComponentProps {
  width?: number;
  height?: number;
  content: string;
  isPlaying?: boolean;
  FPS?: number;
  pixelSize?: number; // size of each pixel
}

export function FlipboardComponent({
  width = 84,
  height = 24,
  content,
  isPlaying = true,
  FPS = 15,
  pixelSize = 8,
}: FlipboardComponentProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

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
    if (!canvasRef.current) return;
    const ctx = canvasRef.current.getContext("2d");
    if (!ctx) return;

    let scrollOffset = width;
    let animationFrame: ReturnType<typeof setTimeout>;

    const draw = () => {
      ctx.clearRect(0, 0, canvasRef.current!.width, canvasRef.current!.height);
      const matrix = textToMatrix(content, scrollOffset);

      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          if (matrix[y][x]) {
            ctx.fillStyle = "#f8fafc"; // "on" pixel (tailwind gray-50)
            ctx.shadowColor = "rgba(34,197,94,0.5)"; // green glow
            ctx.shadowBlur = 2;
          } else {
            ctx.fillStyle = "#1f2937"; // "off" pixel (tailwind gray-800)
            ctx.shadowBlur = 0;
          }
          ctx.beginPath();
          ctx.arc(
            x * pixelSize + pixelSize / 2,
            y * pixelSize + pixelSize / 2,
            pixelSize / 2,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }
      }

      scrollOffset -= 1;
      const textWidth = content.length * 6;
      if (scrollOffset < -textWidth) scrollOffset = width;

      if (isPlaying) {
        animationFrame = setTimeout(() => {
          requestAnimationFrame(draw);
        }, 1000 / FPS);
      }
    };

    draw();

    return () => {
      if (animationFrame) clearTimeout(animationFrame);
    };
  }, [content, width, height, isPlaying, FPS, pixelSize]);

  return (
    <Card className="p-16">
      <div className="flex flex-col items-center space-y-4">
        <div className="text-sm font-mono text-primary">
          LED Matrix Display ({width}×{height}) -{" "}
          {isPlaying ? "LIVE" : "PAUSED"}
        </div>
        <canvas
          ref={canvasRef}
          width={width * pixelSize}
          height={height * pixelSize}
          className="bg-gray-900 rounded"
        />
        <div className="text-xs text-muted-foreground font-mono">
          Refresh Rate: {FPS} FPS | Colors: Monochrome
        </div>
      </div>
    </Card>
  );
}
