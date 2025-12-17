import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { fetchPosts, deletePost } from '../redux/slices/postsSlice';
import './PostsList.css';

const PostsList = () => {
  const dispatch = useAppDispatch();
  const { posts, loading, error } = useAppSelector((state) => state.posts);

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  const handleDelete = (id: number) => {
    dispatch(deletePost(id));
  };

  const handleRefresh = () => {
    dispatch(fetchPosts());
  };

  if (loading && posts.length === 0) {
    return (
      <div className="posts-container">
        <div className="loading">
          <div className="spinner"></div>
          <p>Завантаження постів...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="posts-container">
        <div className="error">
          <p>Помилка: {error}</p>
          <button onClick={handleRefresh} className="retry-btn">
            Спробувати знову
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="posts-container">
      <div className="posts-header">
        <h2>Блог Posts</h2>
        <button 
          onClick={handleRefresh} 
          disabled={loading}
          className="refresh-btn"
        >
          {loading ? 'Оновлення...' : 'Оновити'}
        </button>
      </div>

      {posts.length === 0 ? (
        <p className="no-posts">Немає постів для відображення</p>
      ) : (
        <div className="posts-grid">
          {posts.map((post) => (
            <article key={post.id} className="post-card">
              <div className="post-header">
                <span className="post-id">#{post.id}</span>
                <button
                  onClick={() => handleDelete(post.id)}
                  className="delete-btn"
                  disabled={loading}
                  title="Видалити пост"
                >
                  ×
                </button>
              </div>
              <h3 className="post-title">{post.title}</h3>
              <p className="post-body">{post.body}</p>
              <div className="post-footer">
                <span className="post-user">User ID: {post.userId}</span>
              </div>
            </article>
          ))}
        </div>
      )}

      {loading && posts.length > 0 && (
        <div className="loading-overlay">
          <div className="spinner"></div>
        </div>
      )}
    </div>
  );
};

export default PostsList;
