// import type { ReactNode } from "react";
// import { createContext, useContext, useState } from "react";
// import type { loadout } from "../types/loadout";

// const LoadoutContext = createContext<loadout>({});

// export function LoadoutProvider({ children }: ReactNode) {
//   const [currentLoadout, setCurrentLoadout] = useState<loadout>({});

//   const value = {
//     currentLoadout,
//     setCurrentLoadout,
//   };

//   return (
//     <LoadoutContext.Provider value={value}>{children}</LoadoutContext.Provider>
//   );
// }

// export function useLoadout() {
//   const context = useContext(LoadoutContext);
//   if (!context) {
//     throw new Error("useLoadout must be used within LoadoutProvider");
//   }
//   return context;
// }
