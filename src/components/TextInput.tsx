import { useContext, type FC, type ReactNode } from "react";
import { ThemeContext } from "../contexts/ThemeContext";
import type { Size } from "../utils/size";
import type { Color } from "../utils/color";

interface Props {
  value?: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  size?: Size;
}

function getClasses(size: Size, color: Color): string {
  const classes = ["block", "rounded-full", "px-3", "border", "w-[12rem]"];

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
        "border-red-400",
        "hover:border-red-300",
      );
      break;
    case "orange":
      classes.push(
        "border-orange-400",
        "hover:border-orange-300",
      );
      break;
    case "yellow":
      classes.push(
        "border-yellow-400",
        "hover:border-yellow-300",
      );
      break;
    case "lime":
      classes.push(
        "border-lime-400",
        "hover:border-lime-300",
      );
      break;
    case "green":
      classes.push(
        "border-green-400",
        "hover:border-green-300",
      );
      break;
    case "emerald":
      classes.push(
        "border-emerald-400",
        "hover:border-emerald-300",
      );
      break;
    case "teal":
      classes.push(
        "border-teal-400",
        "hover:border-teal-300",
      );
      break;
    case "blue":
      classes.push(
        "border-blue-400",
        "hover:border-blue-300",
      );
      break;
    case "purple":
      classes.push(
        "border-purple-400",
        "hover:border-purple-300",
      );
      break;
    case "pink":
      classes.push(
        "border-pink-400",
        "hover:border-pink-300",
      );
      break;
    case "rose":
      classes.push(
        "border-rose-400",
        "hover:border-rose-300",
      );
      break;
    case "slate":
      classes.push(
        "border-slate-400",
        "hover:border-slate-300",
      );
      break;
    case "zinc":
      classes.push(
        "border-slate-400",
        "hover:border-slate-300",
      );
      break;
    case "stone":
      classes.push(
        "border-stone-400",
        "hover:border-stone-300",
      );
      break;
  }
  return classes.join(" ");
}

export const TextInput: FC<Props> = ({ onChange, value, size }: Props) => {
  const theme = useContext(ThemeContext);
  const textSize = size ?? "base";

  return (
    <input
      type="text"
      value={value}
      onChange={onChange}
      className={getClasses(textSize, theme.primary)}
    />
  );
};
