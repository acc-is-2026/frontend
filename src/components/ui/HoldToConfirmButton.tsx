import { useEffect, useRef, useState } from "react";
import { Button, type ButtonProps } from "@mantine/core";

interface HoldToConfirmButtonProps extends ButtonProps {
  onConfirm: () => void;
  duration?: number;
}

const HoldToConfirmButton = ({
  onConfirm,
  duration = 1500,
  disabled,
  loading,
  color = "red",
  children,
  ...props
}: HoldToConfirmButtonProps) => {
  const [progress, setProgress] = useState(0);

  const frameRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);

  const stopFrame = () => {
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
    startRef.current = null;
  };

  const tick = (now: number) => {
    if (startRef.current === null) startRef.current = now;

    const next = Math.min((now - startRef.current) / duration, 1);
    setProgress(next);

    if (next >= 1) {
      stopFrame();
      navigator.vibrate?.(50);
      onConfirm();
      return;
    }

    frameRef.current = requestAnimationFrame(tick);
  };

  const startHold = () => {
    if (disabled || loading || frameRef.current !== null) return;
    frameRef.current = requestAnimationFrame(tick);
  };

  const cancelHold = () => {
    if (loading) return;
    stopFrame();
    setProgress(0);
  };

  useEffect(() => stopFrame, []);

  const percent = progress * 100;

  return (
    <Button
      {...props}
      color={color}
      disabled={disabled}
      loading={loading}
      onPointerDown={startHold}
      onPointerUp={cancelHold}
      onPointerLeave={cancelHold}
      onPointerCancel={cancelHold}
      onContextMenu={(e) => e.preventDefault()}
      onKeyDown={(e) => {
        if ((e.key === " " || e.key === "Enter") && !e.repeat) {
          e.preventDefault();
          startHold();
        }
      }}
      onKeyUp={(e) => {
        if (e.key === " " || e.key === "Enter") cancelHold();
      }}
      style={{
        userSelect: "none",
        touchAction: "none",
        background:
          progress > 0
            ? `linear-gradient(to right, var(--mantine-color-${color}-9) ${percent}%, var(--mantine-color-${color}-filled) ${percent}%)`
            : undefined,
      }}
    >
      {children}
    </Button>
  );
};

export default HoldToConfirmButton;
