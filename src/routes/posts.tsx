import { createFileRoute, Link } from "@tanstack/react-router";
import { allPosts } from "content-collections";
import { Fragment } from "react/jsx-runtime";
import { ThemeSwitcher } from "@/components/theme-switcher";

export const Route = createFileRoute("/posts")({
  head: () => ({
    meta: [
      {
        title: "Posts — Zhuo Jinggang",
      },
      {
        name: "description",
        content: "All posts by Zhuo Jinggang.",
      },
    ],
  }),
  component: PostsPage,
});

function PostsPage() {
  const publishedPosts = allPosts
    .filter((post) => post.published)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

  return (
    <div className="grow min-h-screen py-16 md:p-16">
      <div className="text-foreground grid grid-cols-8 gap-8 mx-6 md:mx-auto md:max-w-5xl">
        <Link
          to="/"
          className="text-foreground underline hover:no-underline underline-offset-4 col-span-6 text-sm md:text-base"
        >
          ← Home
        </Link>
        <ThemeSwitcher className="col-span-2 text-sm md:text-base" />

        <div className="col-span-8 row-span-2" />

        <h1 className="col-span-8 underline underline-offset-4">Posts</h1>

        {publishedPosts.map((post) => (
          <Fragment key={post.slug}>
            <div className="flex flex-col gap-2 col-span-8 md:col-span-4 md:col-start-3">
              <Link
                to="/$slug"
                params={{ slug: post.slug }}
                className="text-foreground no-underline hover:underline underline-offset-4"
              >
                {post.title}
              </Link>
              <div className="text-sm opacity-75">{post.summary}</div>
              <span className="text-xs opacity-50">{post.publishedAt}</span>
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
