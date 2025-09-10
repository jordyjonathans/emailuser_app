import { persistReducer, persistStore } from "redux-persist";
import { combineReducers, configureStore } from "@reduxjs/toolkit";
import Application, { ApplicationState } from "./slices/applicationSlice";
import GlobalDialog, { GlobalDialogState } from "./slices/globalDialog";
import storage from "redux-persist/lib/storage";

type RootReducerState = {
  Application: ApplicationState;
  GlobalDialog: GlobalDialogState;
};

const persistedReducer = persistReducer<RootReducerState>(
  {
    key: "root",
    version: 1,
    storage: storage,
    blacklist: ["GlobalDialog"],
  },

  combineReducers({ Application, GlobalDialog })
);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          "persist/PERSIST",
          "persist/REHYDRATE",
          "GlobalDialog/showGlobalDialog",
        ],
        ignoredPaths: [
          "GlobalDialog.onButtonNeutralPress",
          "GlobalDialog.onButtonPositivePress",
        ],
      },
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
