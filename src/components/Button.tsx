import { useContext, type FC, type MouseEventHandler, type ReactNode } from "react";
import type { Color } from "../utils/color";
import { ThemeContext } from "../contexts/ThemeContext";
import type { Size } from "../utils/size";

interface Props {
  onClick?: MouseEventHandler<HTMLButtonElement>
  color?: Color;
  size?: Size;
  children?: ReactNode;
}

function getClasses(color: Color, size: Size): string {
  const classes = ["rounded-full", "px-3", "w-fit", "h-fit"];

  switch (size) {
    case "base":
      classes.push("text-base");
      break;
    case "xs":
      classes.push("text-xs");
      break;
    case "sm":
      classes.push("text-sm");
      break;
    case "lg":
      classes.push("text-lg");
      break;
    case "xl":
      classes.push("text-xl");
      break;
    case "2xl":
      classes.push("text-2xl");
      break;
    case "3xl":
      classes.push("text-3xl");
      break;
    case "4xl":
      classes.push("text-4xl");
      break;
    case "5xl":
      classes.push("text-5xl");
      break;
    case "6xl":
      classes.push("text-6xl");
      break;
    case "7xl":
      classes.push("text-7xl");
      break;
  }

  switch (color) {
    case "red":
      classes.push(
        "bg-red-400",
        "hover:bg-red-300",
        "focus:bg-red-600",
      );
      break;
    case "orange":
      classes.push(
        "bg-orange-400",
        "hover:bg-orange-300",
        "focus:bg-orange-600",
      );
      break;
    case "yellow":
      classes.push(
        "bg-yellow-400",
        "hover:bg-yellow-300",
        "focus:bg-yellow-600",
      );
      break;
    case "lime":
      classes.push(
        "bg-lime-400",
        "hover:bg-lime-300",
        "focus:bg-lime-600",
      );
      break;
    case "green":
      classes.push(
        "bg-green-400",
        "hover:bg-green-300",
        "focus:bg-green-600",
      );
      break;
    case "emerald":
      classes.push(
        "bg-emerald-400",
        "hover:bg-emerald-300",
        "focus:bg-emerald-600",
      );
      break;
    case "teal":
      classes.push(
        "bg-teal-400",
        "hover:bg-teal-300",
        "focus:bg-teal-600",
      );
      break;
    case "blue":
      classes.push(
        "bg-blue-400",
        "hover:bg-blue-300",
        "focus:bg-blue-600",
      );
      break;
    case "purple":
      classes.push(
        "bg-purple-400",
        "hover:bg-purple-300",
        "focus:bg-purple-600",
      );
      break;
    case "pink":
      classes.push(
        "bg-pink-400",
        "hover:bg-pink-300",
        "focus:bg-pink-600",
      );
      break;
    case "rose":
      classes.push(
        "bg-rose-400",
        "hover:bg-rose-300",
        "focus:bg-rose-600",
      );
      break;
    case "slate":
      classes.push(
        "bg-slate-400",
        "hover:bg-slate-300",
        "focus:bg-slate-600",
      );
      break;
    case "zinc":
      classes.push(
        "bg-slate-400",
        "hover:bg-slate-300",
        "focus:bg-slate-600",
      );
      break;
    case "stone":
      classes.push(
        "bg-stone-400",
        "hover:bg-stone-300",
        "focus:bg-stone-600",
      );
      break;
  }

  return classes.join(" ");
}

export const Button: FC<Props> = ({
  onClick,
  color,
  children,
  size,
}: Props) => {
  const theme = useContext(ThemeContext);
  const bgColor = color ?? theme.primary;
  const textSize = size ?? "base"

  return (
    <button
      className={getClasses(bgColor, textSize)}
      onClick={onClick}
    >
      {children}
    </button>
  );
};
