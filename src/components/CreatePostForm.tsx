import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { createPost } from '../redux/slices/postsSlice';
import './CreatePostForm.css';

const CreatePostForm = () => {
  const dispatch = useAppDispatch();
  const { loading } = useAppSelector((state) => state.posts);
  
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (title.trim() && body.trim()) {
      await dispatch(createPost({ title, body }));
      setTitle('');
      setBody('');
      setShowForm(false);
    }
  };

  return (
    <div className="create-post-container">
      {!showForm ? (
        <button 
          onClick={() => setShowForm(true)} 
          className="show-form-btn"
        >
          Створити новий пост
        </button>
      ) : (
        <form onSubmit={handleSubmit} className="create-post-form">
          <h3>Новий пост</h3>
          
          <div className="form-group">
            <label htmlFor="title">Заголовок:</label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Введіть заголовок поста..."
              disabled={loading}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="body">Текст поста:</label>
            <textarea
              id="body"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Введіть текст поста..."
              rows={5}
              disabled={loading}
              required
            />
          </div>

          <div className="form-actions">
            <button 
              type="submit" 
              disabled={loading || !title.trim() || !body.trim()}
              className="submit-btn"
            >
              {loading ? 'Створення...' : 'Створити'}
            </button>
            <button 
              type="button" 
              onClick={() => setShowForm(false)}
              disabled={loading}
              className="cancel-btn"
            >
              Скасувати
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default CreatePostForm;
