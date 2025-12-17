import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';

// Тип для поста
export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

// Інтерфейс стану
interface PostsState {
  posts: Post[];
  loading: boolean;
  error: string | null;
}

// Початковий стан
const initialState: PostsState = {
  posts: [],
  loading: false,
  error: null,
};

// Асинхронна дія для завантаження постів з API
export const fetchPosts = createAsyncThunk<Post[], void, { rejectValue: string }>(
  'posts/fetchPosts',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=10');
      
      if (!response.ok) {
        throw new Error('Помилка завантаження постів');
      }
      
      const data: Post[] = await response.json();
      return data;
    } catch (error) {
      if (error instanceof Error) {
        return rejectWithValue(error.message);
      }
      return rejectWithValue('Невідома помилка');
    }
  }
);

// Асинхронна дія для створення нового поста
export const createPost = createAsyncThunk<
  Post,
  { title: string; body: string },
  { rejectValue: string }
>(
  'posts/createPost',
  async (postData, { rejectWithValue }) => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...postData,
          userId: 1,
        }),
      });

      if (!response.ok) {
        throw new Error('Помилка створення поста');
      }

      const data: Post = await response.json();
      return data;
    } catch (error) {
      if (error instanceof Error) {
        return rejectWithValue(error.message);
      }
      return rejectWithValue('Невідома помилка');
    }
  }
);

// Асинхронна дія для видалення поста
export const deletePost = createAsyncThunk<number, number, { rejectValue: string }>(
  'posts/deletePost',
  async (postId, { rejectWithValue }) => {
    try {
      const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Помилка видалення поста');
      }

      return postId;
    } catch (error) {
      if (error instanceof Error) {
        return rejectWithValue(error.message);
      }
      return rejectWithValue('Невідома помилка');
    }
  }
);

// Створення slice з обробкою асинхронних дій
const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    // Синхронна дія для очищення помилок
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Обробка fetchPosts
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action: PayloadAction<Post[]>) => {
        state.loading = false;
        state.posts = action.payload;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Помилка завантаження';
      });

    // Обробка createPost
    builder
      .addCase(createPost.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createPost.fulfilled, (state, action: PayloadAction<Post>) => {
        state.loading = false;
        state.posts.unshift(action.payload); // Додаємо на початок
      })
      .addCase(createPost.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Помилка створення';
      });

    // Обробка deletePost
    builder
      .addCase(deletePost.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deletePost.fulfilled, (state, action: PayloadAction<number>) => {
        state.loading = false;
        state.posts = state.posts.filter(post => post.id !== action.payload);
      })
      .addCase(deletePost.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Помилка видалення';
      });
  },
});

export const { clearError } = postsSlice.actions;
export default postsSlice.reducer;
