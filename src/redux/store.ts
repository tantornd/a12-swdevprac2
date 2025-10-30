import { configureStore } from '@reduxjs/toolkit';
import bookSlice from './features/bookSlice';
import storage from 'redux-persist/lib/storage';
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER
} from 'redux-persist';

const bookPersistConfig = {
  key: 'book',
  storage
};

const persistedBookReducer = persistReducer(bookPersistConfig, bookSlice);

export const store = configureStore({
  reducer: {
    bookSlice: persistedBookReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER]
      }
    })
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
