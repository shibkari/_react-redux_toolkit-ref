import { configureStore } from '@reduxjs/toolkit';
import productReducer from './slices/productSlice';
import themeReducer from './slices/themeSlice';
import postsReducer from './slices/postsSlice';

export const store = configureStore({
  reducer: {
    product: productReducer,
    theme: themeReducer,
    posts: postsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
