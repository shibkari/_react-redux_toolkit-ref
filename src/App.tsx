import { useEffect } from 'react';
import './App.css';
import ThemeToggle from './components/Counter'; // renamed from Counter.tsx
import UserList from './components/UserList';
import AddUserForm from './components/AddUserForm';
import PostsList from './components/PostsList';
import CreatePostForm from './components/CreatePostForm';
import { useAppSelector } from './redux/hooks';

function App() {
  const theme = useAppSelector((state) => state.theme.theme);

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Redux Toolkit + Async Thunks</h1>
        <ThemeToggle />
      </header>
      
      <main className="app-main">
        <section className="section">
          <h2 className="section-title">Асинхронні дії</h2>
          <CreatePostForm />
          <PostsList />
        </section>

        <section className="section">
          <h2 className="section-title">Інтернет-магазин</h2>
          <AddUserForm />
          <UserList />
        </section>
      </main>
    </div>
  );
}

export default App;
