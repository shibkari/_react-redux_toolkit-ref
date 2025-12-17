# Інтернет-магазин - Redux Toolkit + Асинхронні дії

> Рефакторинг навчального проекту з React Context API на Redux Toolkit з додаванням **асинхронних операцій**

## 📝 Опис проекту

Цей проект демонструє **міграцію з Context API на Redux Toolkit** та інтеграцію **асинхронних дій (async thunks)** для роботи з API. Проект поєднує синхронне управління станом інтернет-магазину з асинхронним завантаженням даних з JSONPlaceholder API.

### 🔄 Що було зроблено:

- ✅ **Context API → Redux Toolkit** - повна заміна управління станом
- ✅ **createSlice** замість useState + useContext
- ✅ **createAsyncThunk** - асинхронні дії для роботи з API
- ✅ **TypeScript** - повна типізація для безпеки
- ✅ **Обробка станів** - pending, fulfilled, rejected
- ✅ **Оптимізація** - збережено React.memo для продуктивності
- ✅ **Структура** - організовано за Redux best practices

## 🆚 Порівняння: До і Після

### ❌ Було (Context API):

```jsx
// AppContext.jsx
const [users, setUsers] = useState([...]);
const [theme, setTheme] = useState('light');

// Використання
const { users, theme, toggleTheme } = useAppContext();
```

### ✅ Стало (Redux Toolkit):

```typescript
// productSlice.ts - Синхронні дії
const productSlice = createSlice({
  name: 'product',
  initialState: { products: [...] },
  reducers: { addProduct: ... }
});

// postsSlice.ts - Асинхронні дії
export const fetchPosts = createAsyncThunk(
  'posts/fetchPosts',
  async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    return response.json();
  }
);

const postsSlice = createSlice({
  name: 'posts',
  initialState: { posts: [], loading: false, error: null },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.posts = action.payload;
        state.loading = false;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.error = action.error.message;
        state.loading = false;
      });
  }
});

// Використання
const dispatch = useAppDispatch();
const { posts, loading, error } = useAppSelector((state) => state.posts);

useEffect(() => {
  dispatch(fetchPosts());
}, [dispatch]);
```

## 🚀 Технології

- **React 19** - бібліотека для побудови інтерфейсів
- **TypeScript** - типізація для безпечного коду
- **Redux Toolkit** - сучасний підхід до Redux
- **React Redux** - офіційні React bindings
- **Vite** - швидкий інструмент збірки
- **JSONPlaceholder API** - тестовий REST API для асинхронних операцій

### Чому Redux Toolkit замість Context API?

| Аспект             | Context API                  | Redux Toolkit                     |
| ------------------ | ---------------------------- | --------------------------------- |
| **Складність**     | Простий для малих проектів   | Структурований для великих        |
| **DevTools**       | Немає вбудованих             | Redux DevTools з time-travel      |
| **Middleware**     | Потребує додаткового коду    | Вбудована підтримка (thunk)       |
| **Продуктивність** | Може викликати зайві рендери | Оптимізовано селекторами          |
| **Структура**      | Вільна                       | Чітка (slices, actions, reducers) |
| **Async операції** | Вимагає власних рішень       | createAsyncThunk out-of-the-box   |

## 🎯 Особливості асинхронних дій

### 1. **fetchPosts** - Завантаження постів з API

```typescript
// Використання
const dispatch = useAppDispatch();
dispatch(fetchPosts());
```

**Стани:**

- ⏳ `pending` - завантаження розпочато
- ✅ `fulfilled` - дані успішно отримано
- ❌ `rejected` - сталася помилка

### 2. **createPost** - Створення нового поста

```typescript
dispatch(createPost({ title: "Заголовок", body: "Текст" }));
```

### 3. **deletePost** - Видалення поста

```typescript
dispatch(deletePost(postId));
```

## 📂 Структура проекту

```
my-redux-app/
├── src/
│   ├── redux/
│   │   ├── store.ts                   # Конфігурація Redux store
│   │   ├── hooks.ts                   # Типізовані хуки (useAppDispatch, useAppSelector)
│   │   └── slices/
│   │       ├── productSlice.ts        # Синхронні дії - продукти магазину
│   │       ├── themeSlice.ts          # Синхронні дії - перемикання теми
│   │       └── postsSlice.ts          # ⭐ АСИНХРОННІ ДІЇ - робота з API
│   ├── components/
│   │   ├── AddUserForm.tsx            # Форма додавання товару (синхронна)
│   │   ├── UserList.tsx               # Список товарів (синхронна)
│   │   ├── UserProfile.tsx            # Картка товару
│   │   ├── UserDetails.tsx            # Деталі товару
│   │   ├── Counter.tsx                # ThemeToggle
│   │   ├── PostsList.tsx              # ⭐ Список постів (асинхронна)
│   │   ├── PostsList.css              # Стилі для постів
│   │   ├── CreatePostForm.tsx         # ⭐ Форма створення поста (асинхронна)
│   │   └── CreatePostForm.css         # Стилі для форми
│   ├── App.tsx                        # Головний компонент
│   ├── App.css                        # Стилі додатку
│   ├── main.tsx                       # Provider підключення
│   └── index.css                      # Глобальні стилі
├── package.json
├── vite.config.ts
└── README.md
```

## 📦 Встановлення та запуск

### Передумови

- Node.js >= 18.0.0
- npm >= 9.0.0

### Крок 1: Клонування репозиторію

```bash
git clone https://github.com/shibkari/my-redux-app.git
cd my-redux-app
```

### Крок 2: Встановлення залежностей

```bash
npm install
```

### Крок 3: Запуск у режимі розробки

```bash
npm run dev
```

Додаток буде доступний: `http://localhost:5173`

### Крок 4: Збірка для production

```bash
npm run build
```

### Крок 5: Попередній перегляд збірки

```bash
npm run preview
```

## 🎯 Функціональні можливості

### 🔄 Асинхронні операції (Posts API)

- **Завантаження постів** з JSONPlaceholder API
- **Створення нового поста** через форму
- **Видалення постів** одним кліком
- **Обробка помилок** з можливістю повторної спроби
- **Індикатори завантаження** для кращого UX
- **Стани**: pending → fulfilled / rejected

### 🛒 Каталог товарів (Синхронні дії)

- Відображення списку електроніки
- Додавання нових товарів через форму
- Ціни та статуси наявності
- Адаптивна сітка (1-4 колонки)

### 🎨 Перемикання теми

- Світла/темна тема
- Збереження в Redux
- Глобальна зміна через CSS класи
- Плавні переходи

## 💡 Ключові зміни при міграції

### 1️⃣ Context → Redux Store

**Було:**

```jsx
// AppContext.jsx
export const AppProvider = ({ children }) => {
  const [users, setUsers] = useState([...]);
  return <AppContext.Provider value={{users, ...}}>{children}</AppContext.Provider>;
};
```

**Стало:**

```typescript
// store.ts
export const store = configureStore({
  reducer: {
    product: productReducer,
    theme: themeReducer,
    posts: postsReducer, // ⭐ Асинхронний slice
  },
});
```

### 2️⃣ useState → createSlice (синхронні дії)

**Було:**

```jsx
const [theme, setTheme] = useState("light");
const toggleTheme = () =>
  setTheme((prev) => (prev === "light" ? "dark" : "light"));
```

**Стало:**

```typescript
const themeSlice = createSlice({
  name: "theme",
  initialState: { theme: "light" },
  reducers: {
    toggleTheme: (state) => {
      state.theme = state.theme === "light" ? "dark" : "light";
    },
  },
});
```

### 3️⃣ Додавання асинхронних дій (createAsyncThunk)

**Новинка в цьому проекті:**

```typescript
// postsSlice.ts
export const fetchPosts = createAsyncThunk(
  "posts/fetchPosts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts?_limit=10"
      );
      if (!response.ok) throw new Error("Помилка завантаження");
      return response.json();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const postsSlice = createSlice({
  name: "posts",
  initialState: { posts: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.posts = action.payload;
        state.loading = false;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.error = action.payload;
        state.loading = false;
      });
  },
});
```

### 4️⃣ useContext → useSelector + useDispatch

**Було:**

```jsx
const { theme, toggleTheme } = useAppContext();
<button onClick={toggleTheme}>...</button>;
```

**Стало (синхронні дії):**

```typescript
const theme = useAppSelector((state) => state.theme.theme);
const dispatch = useAppDispatch();
<button onClick={() => dispatch(toggleTheme())}>...</button>;
```

**Стало (асинхронні дії):**

```typescript
const { posts, loading, error } = useAppSelector((state) => state.posts);
const dispatch = useAppDispatch();

useEffect(() => {
  dispatch(fetchPosts()); // Автоматичне завантаження при mount
}, [dispatch]);
```

## 🔧 Основні переваги рефакторингу

- ✅ **Redux DevTools** - дебагінг з time-travel
- ✅ **Типізація** - TypeScript для безпеки
- ✅ **Структура** - чітке розділення логіки
- ✅ **Масштабованість** - легко додавати нові slices
- ✅ **Async Operations** - createAsyncThunk для роботи з API
- ✅ **Обробка помилок** - вбудована підтримка pending/fulfilled/rejected
- ✅ **Middleware** - Redux Thunk із коробки
- ✅ **Тестування** - простіше тестувати reducers та async thunks

## 📊 Redux DevTools

Для кращого досвіду розробки встановіть розширення:

- [Redux DevTools для Chrome](https://chrome.google.com/webstore/detail/redux-devtools/lmhkpmbekcpmknklioeibfkpmmfibljd)
- [Redux DevTools для Firefox](https://addons.mozilla.org/uk/firefox/addon/reduxdevtools/)

**Можливості:**

- 🔍 Перегляд всіх actions та state changes
- ⏱️ Time-travel debugging
- 📸 Експорт/імпорт стану
- 🎬 Запис та відтворення дій

## 🛠️ Деплоймент

### Vercel (Рекомендовано)

```bash
# 1. Встановіть Vercel CLI
npm install -g vercel

# 2. Деплой
vercel

# Або без CLI - підключіть GitHub репозиторій на vercel.com
```

### Netlify

```bash
# 1. Збірка проекту
npm run build

# 2. Завантажте папку dist на netlify.com
# Або використовуйте Netlify CLI:
npm install -g netlify-cli
netlify deploy --prod
```

### GitHub Pages

```bash
# 1. Додайте base в vite.config.ts:
# base: '/repository-name/'

# 2. Встановіть gh-pages
npm install --save-dev gh-pages

# 3. Додайте в package.json scripts:
# "deploy": "npm run build && gh-pages -d dist"

# 4. Деплой
npm run deploy
```

## 📚 Посилання

- **Redux Toolkit Docs**: https://redux-toolkit.js.org/
- **createAsyncThunk Guide**: https://redux-toolkit.js.org/api/createAsyncThunk
- **React Redux Hooks**: https://react-redux.js.org/api/hooks
- **Vite Documentation**: https://vitejs.dev/
- **JSONPlaceholder API**: https://jsonplaceholder.typicode.com/

## 📖 Що було вивчено в цьому проекті

### ✅ Redux Toolkit Basics

- Налаштування store з `configureStore`
- Створення slices з `createSlice`
- Типізовані хуки (`useAppDispatch`, `useAppSelector`)

### ✅ Асинхронні операції (Основне завдання ДЗ)

- **createAsyncThunk** для роботи з API
- Обробка трьох станів: `pending`, `fulfilled`, `rejected`
- Обробка помилок з `rejectWithValue`
- `extraReducers` для асинхронних дій
- Оптимістичні оновлення UI

### ✅ TypeScript Integration

- Типізація state, actions, payloads
- Типізація асинхронних thunks
- `RootState` та `AppDispatch` types

### ✅ Best Practices

- Розділення синхронних та асинхронних slices
- Структура папок за Redux стандартами
- Обробка loading та error станів
- Responsive UI з індикаторами завантаження

## 🎓 Критерії виконання ДЗ

### ✅ Коректність виконання

- ✅ Проект ініціалізовано за допомогою Vite
- ✅ Redux Toolkit встановлено (`@reduxjs/toolkit`, `react-redux`)
- ✅ Асинхронні дії інтегровані через `createAsyncThunk`
- ✅ Обробка станів: pending, fulfilled, rejected
- ✅ Проект запускається без помилок

### ✅ Чистота коду

- ✅ TypeScript для типізації
- ✅ Використання `const` замість `let`
- ✅ Правильне іменування змінних
- ✅ Компоненти та Redux логіка розділені
- ✅ Окремі файли для slices та компонентів

### ✅ Документація

- ✅ README.md з описом проекту
- ✅ Інструкції зі встановлення та запуску
- ✅ Опис асинхронних операцій
- ✅ Приклади використання

### ✅ Структура проекту

- ✅ `src/redux/store.ts` - конфігурація
- ✅ `src/redux/slices/` - slices з async діями
- ✅ `src/redux/hooks.ts` - типізовані хуки
- ✅ `src/components/` - React компоненти

## 💡 Що далі?

Після виконання цього проекту ви можете:

- 🚀 Додати більше асинхронних операцій (оновлення, пагінація)
- 🔍 Інтегрувати реальний API замість JSONPlaceholder
- 💾 Додати персистентність стану (Redux Persist)
- 🧪 Написати тести для async thunks
- 📊 Додати RTK Query для кращої роботи з API

## 👨‍💻 Автор

- GitHub: [@shibkari](https://github.com/shibkari)

## 📄 Ліцензія

MIT License - використовуйте вільно 💙

---

**✨ Навчальний проект з міграції Context API → Redux Toolkit + Асинхронні операції**

**Виконано вимоги:**

- ✅ Vite + React + TypeScript
- ✅ Redux Toolkit з createAsyncThunk
- ✅ Обробка pending/fulfilled/rejected
- ✅ Повна документація
- ✅ Готовий до деплойменту
