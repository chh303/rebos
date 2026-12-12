import {
    createContext, useContext, useEffect, useReducer, useState, 
    ReactNode, Dispatch,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AppState, Action, reducer, initialState } from "./reducer";

const STORAGE_KEY = "rebos-state";

type AppContextValue = { state: AppState; dispatch: Dispatch<Action> };

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [loaded, setLoaded] = useState(false);

  // Load once at startup
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((json) => {
      if (json) dispatch({ type: "load", state: JSON.parse(json) });
    })
    .finally(() => setLoaded(true));
  }, []);
  
  // Save every time state changes (but not before loading has finished)
  useEffect(() => {
    if(loaded) AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}, [state, loaded]);
    
  if(!loaded) return null; // can be replaced with a loaded spinner later?

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside <AppProvider>");
  return ctx;
}
