import { create } from "zustand";
import { combine, createJSONStorage, persist } from "zustand/middleware";

export type Counter = CounterPrimitive | CounterVertical | CounterHorizontal;

export interface CounterPrimitive {
  id: number;
  name: string;
  type: "primitive";
  counter: number;
  increaseKey?: string;
  decreaseKey?: string;
}

export interface CounterVertical {
  id: number;
  type: "vertical";
  top: Counter;
  bottom: Counter;
}

export interface CounterHorizontal {
  id: number;
  type: "horizontal";
  left: Counter;
  right: Counter;
}

const initialCounter = {
  type: "primitive",
  counter: 0,
  id: 0,
  name: "",
} as Counter;

export const useCounterStore = create(
  persist(
    combine(
      {
        counters: initialCounter,
        prevId: 4,
      },
      (set, get) => ({
        getById(id: number): Counter {
          function innerGetById(id: number, counter: Counter): Counter | null {
            if (counter.id == id) {
              return counter;
            }

            if (counter.type == "primitive") {
              return null;
            }

            if (counter.type == "vertical") {
              return (
                innerGetById(id, counter.top) ||
                innerGetById(id, counter.bottom)
              );
            }

            if (counter.type == "horizontal") {
              return (
                innerGetById(id, counter.left) ||
                innerGetById(id, counter.right)
              );
            }

            return null;
          }

          const res = innerGetById(id, get().counters);
          if (!res) {
            throw new Error("Unknown id: " + id);
          }

          return res;
        },

        patch(id: number, counter: Counter) {
          set((state) => {
            function innerPatch(
              id: number,
              counter: Counter,
              cur: Counter,
            ): Counter {
              if (id == cur.id) {
                return counter;
              }

              if (cur.type == "horizontal") {
                return {
                  ...cur,
                  left: innerPatch(id, counter, cur.left),
                  right: innerPatch(id, counter, cur.right),
                };
              }

              if (cur.type == "vertical") {
                return {
                  ...cur,
                  top: innerPatch(id, counter, cur.top),
                  bottom: innerPatch(id, counter, cur.bottom),
                };
              }
              return cur;
            }

            return { counters: innerPatch(id, counter, state.counters) };
          });
        },

        increase(id: number) {
          const counter = this.getById.bind(this)(id);
          if (counter.type != "primitive") {
            throw new Error("Counter must be primitive: " + counter.id);
          }

          this.patch(id, { ...counter, counter: counter.counter + 1 });
        },

        decrease(id: number) {
          const counter = this.getById.bind(this)(id);
          if (counter.type != "primitive") {
            throw new Error("Counter must be primitive: " + counter.id);
          }

          this.patch(id, { ...counter, counter: counter.counter - 1 });
        },

        changeName(id: number, name: string) {
          const counter = this.getById.bind(this)(id);
          if (counter.type != "primitive") {
            throw new Error("Counter must be primitive: " + counter.id);
          }

          this.patch(id, { ...counter, name: name });
        },

        splitUp(id: number) {
          const counter = this.getById.bind(this)(id);
          if (counter.type != "primitive") {
            throw new Error("Counter must be primitive: " + counter.id);
          }

          set((state) => {
            const prevId = state.prevId;
            this.patch(id, {
              id: prevId + 1,
              type: "vertical",
              top: counter,
              bottom: {
                id: prevId + 2,
                type: "primitive",
                name: "",
                counter: 0,
              },
            });

            return { prevId: prevId + 2 };
          });
        },

        splitDown(id: number) {
          const counter = this.getById.bind(this)(id);
          if (counter.type != "primitive") {
            throw new Error("Counter must be primitive: " + counter.id);
          }

          set((state) => {
            const prevId = state.prevId;
            this.patch(id, {
              id: prevId + 1,
              type: "vertical",
              bottom: counter,
              top: {
                name: "",
                id: prevId + 2,
                type: "primitive",
                counter: 0,
              },
            });

            return { prevId: prevId + 2 };
          });
        },

        splitRight(id: number) {
          const counter = this.getById.bind(this)(id);
          if (counter.type != "primitive") {
            throw new Error("Counter must be primitive: " + counter.id);
          }

          set((state) => {
            const prevId = state.prevId;
            this.patch(id, {
              id: prevId + 1,
              type: "horizontal",
              right: counter,
              left: {
                id: prevId + 2,
                name: "",
                type: "primitive",
                counter: 0,
              },
            });

            return { prevId: prevId + 2 };
          });
        },

        splitLeft(id: number) {
          const counter = this.getById.bind(this)(id);
          if (counter.type != "primitive") {
            throw new Error("Counter must be primitive: " + counter.id);
          }

          set((state) => {
            const prevId = state.prevId;
            this.patch(id, {
              id: prevId + 1,
              type: "horizontal",
              left: counter,
              right: {
                name: "",
                id: prevId + 2,
                type: "primitive",
                counter: 0,
              },
            });

            return { prevId: prevId + 2 };
          });
        },

        reset(id: number) {
          const counter = this.getById.bind(this)(id);
          if (counter.type != "primitive") {
            throw new Error("Counter must be primitive: " + counter.id);
          }

          this.patch(id, { ...initialCounter, id: counter.id });
        },

        delete(id: number) {
          function getParent(id: number, counter: Counter): Counter | boolean {
            if (counter.id == id) {
              return true;
            }

            if (counter.type == "primitive") {
              return false;
            }

            if (counter.type == "vertical") {
              const ret = [
                getParent(id, counter.bottom),
                getParent(id, counter.top),
              ];
              if (ret.includes(true)) {
                return counter;
              }
              return ret[0] || ret[1];
            }

            if (counter.type == "horizontal") {
              const ret = [
                getParent(id, counter.left),
                getParent(id, counter.right),
              ];
              if (ret.includes(true)) {
                return counter;
              }
              return ret[0] || ret[1];
            }

            return false;
          }

          const counter = this.getById.bind(this)(id);
          if (counter.type != "primitive") {
            throw new Error("Counter with id: " + id + " is not primitive");
          }

          const parent = getParent(id, get().counters);
          if (typeof parent == "boolean") {
            throw new Error("No parent could be found id: " + id);
          }

          if (parent.type == "primitive") {
            throw new Error(`Counter with ID ${parent.id} cannot be primitive`);
          }

          const children =
            parent.type == "vertical"
              ? [parent.top, parent.bottom]
              : [parent.left, parent.right];

          const remainingChild = children.filter((child) => child.id != id)[0];

          this.patch(parent.id, remainingChild);
        },

        isParent(id: number) {
          return this.getById.bind(this)(id).id == get().counters.id;
        },
      }),
    ),

    {
      name: "counter-storage",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
