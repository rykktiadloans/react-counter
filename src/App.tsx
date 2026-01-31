import { useState } from "react";
import { CounterWindow } from "./components/CounterWindow";
import { useCounterStore } from "./store/counters";
import { defaultTheme, ThemeContext } from "./contexts/ThemeContext";

function App() {
  const counter = useCounterStore((state) => state.counters);

  return (
    <ThemeContext value={defaultTheme}>
      <div className="w-screen h-screen p-6 bg-gray-600">
        <CounterWindow counterId={counter.id} />
      </div>
    </ThemeContext>
  );
}

export default App;
