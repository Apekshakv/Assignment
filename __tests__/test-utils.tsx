import { PropsWithChildren } from "react";
import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import { render } from "@testing-library/react";
import preferencesReducer from "@/store/preferencesSlice";
import contentReducer from "@/store/contentSlice";
import uiReducer from "@/store/uiSlice";

const rootReducer = combineReducers({
  preferences: preferencesReducer,
  content: contentReducer,
  ui: uiReducer,
});

type RootState = ReturnType<typeof rootReducer>;

export function renderWithStore(ui: React.ReactElement, preloadedState?: Partial<RootState>) {
  const store = configureStore({
    reducer: rootReducer,
    preloadedState,
  });

  function Wrapper({ children }: PropsWithChildren) {
    return <Provider store={store}>{children}</Provider>;
  }

  return { store, ...render(ui, { wrapper: Wrapper }) };
}
