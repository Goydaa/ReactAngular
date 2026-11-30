import { Link } from 'react-router-dom';
import { posts } from '../data';

// Упражнение 1 (ч.8): блог — /posts и /posts/:postId. Данные — массив в памяти.
function PostsList() {
  return (
    <div>
      <h1>Блог</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.id}><Link to={`/part8/posts/${post.id}`}>{post.title}</Link></li>
        ))}
      </ul>
    </div>
  );
}
export default PostsList;
