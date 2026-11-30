import { useNavigate, useParams } from 'react-router-dom';
import { posts } from '../data';
import Breadcrumbs from '../Breadcrumbs';

function PostPage() {
  const { postId } = useParams();
  const navigate = useNavigate();
  const post = posts.find((p) => p.id === Number(postId));

  if (!post) {
    return (
      <div>
        <h1>Пост не найден</h1>
        <button onClick={() => navigate('/part8/posts')}>К блогу</button>
      </div>
    );
  }

  return (
    <article>
      <Breadcrumbs items={[{ label: 'Главная', to: '/part8' }, { label: 'Блог', to: '/part8/posts' }, { label: post.title }]} />
      <h1>{post.title}</h1>
      <p>{post.text}</p>
      <button onClick={() => navigate(-1)}>← Назад</button>
    </article>
  );
}
export default PostPage;
