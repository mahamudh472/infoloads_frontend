import HomePage from '../src/screens/HomePage.jsx';

import { getBlogs } from '../src/data/blogs.js';

export default async function Page() {
  const posts = await getBlogs();

  return <HomePage posts={posts} />;
}
