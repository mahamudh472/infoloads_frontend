import { posts } from '../src/data/posts.js';
import HomePage from '../src/screens/HomePage.jsx';

export default function Page() {
  return <HomePage posts={posts} />;
}
