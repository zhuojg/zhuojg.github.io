import { createFileRoute, Link } from "@tanstack/react-router";
import { allPosts } from "content-collections";
import { Fragment } from "react/jsx-runtime";
import { ThemeSwitcher } from "@/components/theme-switcher";

export const Route = createFileRoute("/")({ component: App });

function App() {
  const publishedPosts = allPosts
    .filter((post) => post.published)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  const latestPosts = publishedPosts.slice(0, 3);

  return (
    <div className="grow min-h-screen py-16 md:p-16">
      <div className="text-foreground grid grid-cols-8 gap-8 mx-6 md:mx-auto md:max-w-5xl">
        <Link
          to="/"
          className="text-foreground underline hover:no-underline underline-offset-4 col-span-6 text-sm md:text-base"
        >
          Zhuo Jinggang
        </Link>
        <ThemeSwitcher className="col-span-2 text-sm md:text-base" />

        <div className="col-span-8 row-span-2" />

        <img
          className="size-32 col-span-8 md:col-span-2 md:col-start-3 my-0!"
          src="/avatar.jpeg"
          alt="avatar"
        />

        <div className="col-span-8 md:col-span-4 grid grid-cols-[auto_1fr] gap-x-8 gap-y-2 content-start text-sm">
          <span>Email:</span>
          <a
            className="hover:underline underline-offset-4"
            href="mailto: jg.zhuo@outlook.com"
          >
            jg.zhuo@outlook.com
          </a>
          <span>GitHub:</span>
          <a
            className="hover:underline underline-offset-4"
            href="https://github.com/zhuojg"
          >
            zhuojg
          </a>
          <span>Work:</span>
          <a
            className="hover:underline underline-offset-4"
            href="https://www.tezign.com/"
          >
            Tezign
          </a>
          <span>How I code:</span>
          <a
            className="hover:underline underline-offset-4"
            href="https://github.com/zhuojg/zstack"
          >
            zstack
          </a>
        </div>

        {publishedPosts.length > 0 && (
          <>
            <div className="col-span-8 row-span-2" />

            <h2 className="col-span-8 underline underline-offset-4">Posts</h2>
          </>
        )}

        {latestPosts.map((post) => (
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

        {publishedPosts.length > 3 && (
          <div className="col-span-8 md:col-span-4 md:col-start-3">
            <Link
              to="/posts"
              className="text-sm text-foreground opacity-75 hover:opacity-100 hover:underline underline-offset-4"
            >
              All posts →
            </Link>
          </div>
        )}

        <div className="col-span-8 row-span-2" />

        <h2 className="col-span-8 underline underline-offset-4">Projects</h2>

        {[
          {
            name: "Exploratory Decoding",
            link: "https://kaihuatang.github.io/ExploratoryDecoding/",
            date: "Dec, 2026",
            introduction:
              "Contributed to an AAAI 2027 paper on diverse open-ended LLM generation",
          },
          {
            name: "Suprematics.AI",
            link: "https://suprematics.ai",
            date: "Oct, 2025",
            introduction: "From Concept to Viral, In Just One Sentence",
          },
          {
            name: "GenDAM",
            link: "https://gendam.ai",
            date: "May, 2024",
            introduction:
              "Privacy first generative DAM.\n A cross-platform desktop application for managing, processing, and searching multimedia content using Rust-based libraries and AI models.",
          },
          {
            name: "MuseAI",
            link: "https://museai.cc",
            date: "Jul, 2023",
            introduction: "AIGC Playground",
          },
          {
            name: "MyMfers",
            link: "https://mymfers.xyz",
            date: "Sept, 2022",
            introduction: "Mix and match to claim your mfers",
          },
          {
            name: "Subculture Colorization",
            link: "https://github.com/tezignlab/subculture-colorization",
            date: "Mar, 2021",
            introduction: "Paper about colors in Chinese Youth Subculture",
          },
          {
            name: "CalligraphyGAN",
            link: "https://arxiv.org/abs/2012.00744",
            date: "Dec, 2020",
            introduction: "Paper about Chinese calligraphy generation with GAN",
          },
        ].map((project) => (
          <Fragment key={project.name}>
            <div className="col-span-8 md:col-span-4 md:col-start-3 flex flex-col gap-2">
              <Link
                className="text-foreground no-underline hover:underline underline-offset-4 col-span-6"
                to={project.link}
              >
                {project.name}
              </Link>

              <div className="text-sm opacity-75">{project.introduction}</div>
              <span className="text-xs opacity-50">
                {project.date}
              </span>
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
