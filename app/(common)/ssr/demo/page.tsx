import pageStyles from "@/app/_styles/demo.module.scss";

interface PostProps {
  id: number;
  userId: number;
  title: string;
  body: string;
}

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function getPosts(): Promise<PostProps[]> {
  // simulate API delay
  await delay(0);

  const response = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=15",
    { cache: "no-store" } // ensures SSR (no caching)
  );

  return response.json();
}

export default async function SSRPage() {
  const posts = await getPosts();

  return (
    <div className={`container ${pageStyles.pageContainer}`}>
      <h1 className={pageStyles.title}>SSR Example: Posts</h1>
      <p className={pageStyles.pageDesc}>
        This is a <strong>Server Side Rendering (SSR)</strong> example, where
        the data is fetched on the server at request time and sent with the
        HTML.
      </p>

      <div className={pageStyles.posts}>
        {posts.map((post) => (
          <div key={post.id} className={pageStyles.post}>
            <p>{post.userId}</p>
            <p className={pageStyles.title}>{post.title}</p>
            <p className={pageStyles.body}>{post.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
