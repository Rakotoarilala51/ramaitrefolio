"use client";

import Link from "next/link";
import { useEntries } from "@/hooks/useContent";

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    // Same result on the server and in every visitor's browser.
    timeZone: "UTC",
  });
}

export default function AllBlogs() {
  const { data: blogs = [] } = useEntries("blogs");

  return (
    <div>
      <div className="flex max-w-3xl flex-col space-y-16">
        {blogs.map((blog) => (
          <Link
            key={blog.id}
            href={`/blogs/${blog.slug}`}
            className="relative md:p-8"
          >
            <div className="relative z-50">
              <small className="md:border-l md:border-zinc-700 md:pl-4 text-zinc-500 block">
                {formatDate(blog.date)}
              </small>
              <h2 className="text-zinc-200 font-bold text-lg mt-4">
                {blog.title}
              </h2>
              <p className="text-zinc-200 font-normal text-sm mt-4 leading-loose max-w-4xl">
                {blog.description}
              </p>
              <p className="text-cyan-500 text-sm mt-6 block">Read More</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}