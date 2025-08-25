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
  console.log("📡 Fetching posts from server...");

  await delay(500);

  const response = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=15",
    { next: { revalidate: 60 } } // Build static, revalidate every 60s
  );

  return response.json();
}

export default async function SSGPage() {
  const posts = await getPosts();

  return (
    <div className={`container ${pageStyles.pageContainer}`}>
      <h1 className={pageStyles.title}>SSG Example: Posts</h1>
      <p className={pageStyles.pageDesc}>
        This is a &quot;Static Site Generation (SSG)&quot; example with
        &quot;Incremental Static Regeneration (ISR)&quot;, where the page is
        pre-rendered at build time and can be updated in the background at a
        defined interval.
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
