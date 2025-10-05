import { Suspense } from "react";
import styles from "../styles/dashboard.module.css";
import Link from "next/link";

async function getData() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  if (!res.ok) {
    throw new Error("Failed to fetch data");
  }
  return res.json();
}

export default async function DashboardPage({ posts }: any) {
  const data = await getData();
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.title}>Dashboard Page</div>
        <Suspense fallback={<div>Loading posts...</div>}>
          <div>
            {data.map((post: any) => (
              <Link
                key={post.id}
                href={`/dashboard/${post.id}`}
                className={styles.single}
              >
                <h2>{post.title}</h2>
                <p>{post.body}</p>
              </Link>
            ))}
          </div>
        </Suspense>
      </main>
    </div>
  );
}
