import { configureStore } from "@reduxjs/toolkit";
import { noticeApi } from "./api/noticeApi/noticeApi";

export const store = configureStore({
  reducer: {
    [noticeApi.reducerPath]: noticeApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(noticeApi.middleware),
});

// Optional: TS types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
