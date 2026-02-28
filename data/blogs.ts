export type Blog = {
  slug: string;
  author: string;
  date: string;
  title: string;
  description: string;
  image: string;
};

export const blogs: Blog[] = [
  {
    slug: "what-is-a-website-template",
    author: "Manu Arora",
    date: "2022-11-28",
    title: "What is a website template",
    description:
      "A website template is a pre-designed website that can be customized to suit your needs. In this post, we'll take a look at what a website template is and why it can be a great creative outlet for writers",
    image: "/images/blogs/what-is-a-website-template/template.avif",
  },
  {
    slug: "what-is-a-blog-anyway",
    author: "Tyler Durden",
    date: "2022-09-02",
    title: "What is a blog anyway",
    description:
      "A blog is a website that is updated regularly with new content. It is a great way to share your thoughts and ideas with the world. In this blog post, we will discuss what a blog is and how to create one.",
    image: "/images/blogs/what-is-a-blog-anyway/landing.webp",
  },
];