"use client";
import React from "react";
import pageStyles from "@/app/_styles/demo.module.scss";
import { useEffect, useState } from "react";

interface postProps {
  id: number;
  userId: number;
  title: string;
  body: string;
}

const CSRpage = () => {
  const [posts, setPosts] = useState<postProps[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // fetch posts from dummy API
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=15")
      .then((res) => res.json())
      .then((data: postProps[]) => {
        setPosts(data);
        setLoading(false);
      });
  }, []);

  if (loading)
    return (
      <div className={`container ${pageStyles.pageContainer}`}>
        <h1 className={pageStyles.title}>CSR Example: Posts</h1>
        <div className={pageStyles.loading}>LOADING...</div>
      </div>
    );

  return (
    <div className={`container ${pageStyles.pageContainer}`}>
      <h1 className={pageStyles.title}>CSR Example: Posts</h1>
      <p className={pageStyles.pageDesc}>
        This is a Client Side Rendering Method Example, Where we load the data
        (i.e posts here) are being fetched on client on each request.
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
};

export default CSRpage;
