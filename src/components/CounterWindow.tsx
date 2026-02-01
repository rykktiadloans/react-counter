import { useEffect, type FC, type MouseEvent } from "react";
import { useCounterStore, type CounterPrimitive } from "../store/counters";
import { Button } from "./Button";
import { TextInput } from "./TextInput";
import { KeySelector } from "./KeySelector";

interface Props {
  counterId: number;
}

export const CounterWindow: FC<Props> = ({ counterId }: Props) => {
  const store = useCounterStore();
  const counter = store.getById(counterId);

  const isParent = store.isParent(counterId);

  const handleIncrease = (event: MouseEvent<HTMLButtonElement>) => {
    event.currentTarget.blur();
    store.increase(counterId);
  };
  const handleDecrease = (event: MouseEvent<HTMLButtonElement>) => {
    event.currentTarget.blur();
    store.decrease(counterId);
  };

  const handleSplitUp = (event: MouseEvent<HTMLButtonElement>) => {
    event.currentTarget.blur();
    store.splitUp(counterId);
  };
  const handleSplitDown = (event: MouseEvent<HTMLButtonElement>) => {
    event.currentTarget.blur();
    store.splitDown(counterId);
  };
  const handleSplitLeft = (event: MouseEvent<HTMLButtonElement>) => {
    event.currentTarget.blur();
    store.splitLeft(counterId);
  };
  const handleSplitRight = (event: MouseEvent<HTMLButtonElement>) => {
    event.currentTarget.blur();
    store.splitRight(counterId);
  };

  const handleChangeName = (event: React.ChangeEvent<HTMLInputElement>) => {
    store.changeName(counterId, event.currentTarget.value);
  };

  const handleReset = (event: MouseEvent<HTMLButtonElement>) => {
    event.currentTarget.blur();
    store.reset(counterId);
  };

  const handleClose = (event: MouseEvent<HTMLButtonElement>) => {
    event.currentTarget.blur();
    store.delete(counterId);
  };

  useEffect(() => {
    function handleKeypress(event: KeyboardEvent) {
      const code = event.code;

      if (counter.type != "primitive") {
        throw new Error(`Counter with id ${counter.id} is not primitive`);
      }

      if (counter.increaseKey == code) {
        store.increase(counterId);
      }
      if (counter.decreaseKey == code) {
        store.decrease(counterId);
      }
    }
    if (counter.type == "primitive") {
      window.addEventListener("keydown", handleKeypress);

      return () => window.removeEventListener("keydown", handleKeypress);
    }
  }, [counter]);

  if (counter.type == "vertical") {
    return (
      <div className="flex flex-col gap-6 w-full h-full">
        <div className="w-full h-1/2">
          <CounterWindow counterId={counter.top.id} />
        </div>
        <div className="w-full h-1/2">
          <CounterWindow counterId={counter.bottom.id} />
        </div>
      </div>
    );
  }

  if (counter.type == "horizontal") {
    return (
      <div className="flex flex-row gap-6 w-full h-full">
        <div className="w-1/2 h-full">
          <CounterWindow counterId={counter.left.id} />
        </div>
        <div className="w-1/2 h-full">
          <CounterWindow counterId={counter.right.id} />
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex justify-center items-center w-full h-full bg-white rounded-xl">
      <div className="absolute top-3">
        <Button color="slate" size="xl" onClick={handleSplitUp}>
          U
        </Button>
      </div>
      <div className="absolute left-3">
        <Button color="slate" size="xl" onClick={handleSplitLeft}>
          L
        </Button>
      </div>
      <div className="absolute right-3">
        <Button color="slate" size="xl" onClick={handleSplitRight}>
          R
        </Button>
      </div>
      <div className="absolute bottom-3">
        <Button color="slate" size="xl" onClick={handleSplitDown}>
          D
        </Button>
      </div>
      <div className="absolute top-3 left-3 flex flex-row gap-3">
        <KeySelector isIncrease={true} counterId={counterId} />
        <KeySelector isIncrease={false} counterId={counterId} />
      </div>
      <div className="absolute top-3 right-3">
        <Button color="red" onClick={handleClose} disabled={isParent}>
          Close
        </Button>
      </div>
      <div className="absolute bottom-3 left-3">
        <Button color="orange" onClick={handleReset}>
          Reset
        </Button>
      </div>
      <div className="flex flex-col gap-3 items-center">
        <TextInput value={counter.name} onChange={handleChangeName} />
        <div className="flex flex-row gap-3 items-center">
          <Button onClick={handleDecrease} size="3xl">
            -
          </Button>
          <div className="text-6xl">{counter.counter}</div>
          <Button onClick={handleIncrease} size="3xl">
            +
          </Button>
        </div>
      </div>
    </div>
  );
};
