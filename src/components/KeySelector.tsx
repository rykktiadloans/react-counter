import { useEffect, useState, type FC, type MouseEvent, type MouseEventHandler } from "react";
import { Button } from "./Button";
import { useCounterStore, type CounterPrimitive } from "../store/counters";

interface Props {
  counterId: number;
  isIncrease: boolean;
}

function getKeyName(key: string): string {
  if (key.startsWith("Key")) {
    return key.slice(3);
  }
  return key;
}

export const KeySelector: FC<Props> = ({ counterId, isIncrease }: Props) => {
  const store = useCounterStore();
  const counter = store.getById(counterId);

  if (counter.type != "primitive") {
    return (
      <span className="text-red-600">
        Error: counter {counter.id} is not primitive
      </span>
    );
  }

  const [isListening, setIsListening] = useState(false);
  const key = isIncrease ? counter.increaseKey : counter.decreaseKey;

  const textContent = isIncrease ? "Increase" : "Decrease";
  const buttonContent = isListening
    ? "Listening..."
    : key && key.length > 0
      ? getKeyName(key)
      : "<unset>";

  const color = isListening
    ? "red"
    : key && key.length > 0
      ? undefined
      : "slate";

  useEffect(() => {
    function handleKeyPress(event: KeyboardEvent) {
      const code = event.code;

      if (code == "Escape") {
        setIsListening(false)
        if (isIncrease) {
          const {increaseKey, ...newCounter} = counter as CounterPrimitive
          store.patch(counterId, newCounter)
        }
        else {
          const {decreaseKey, ...newCounter} = counter as CounterPrimitive
          store.patch(counterId, newCounter)

        }
        return;
      }
      store.patch(counterId, {
        ...counter,
        [isIncrease ? "increaseKey" : "decreaseKey"]: code,
      });

      setIsListening(false);
    }

    if (isListening) {
      window.addEventListener("keydown", handleKeyPress);

      return () => window.removeEventListener("keydown", handleKeyPress);
    }
  }, [isListening]);

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.currentTarget.blur()
    if (!isListening) {
      setIsListening(true);
      return;
    }
    setIsListening(false);
  };

  return (
    <div className="flex flex-col gap-2 items-center">
      <div className="text-center">{textContent}</div>
      <Button color={color} onClick={handleClick}>
        {buttonContent}
      </Button>
    </div>
  );
};
