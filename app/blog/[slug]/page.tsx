import { notFound } from "next/navigation";

const blogPosts = [
  { slug: "blog-one", title: "Welcome to Blog One" },
  { slug: "blog-two", title: "Welcome to Blog Two" },
  { slug: "blog-three", title: "Welcome to Blog Three" },
  { slug: "blog-four", title: "Welcome to Blog Four" },
];

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="flex justify-center items-center h-[70vh]">
      <h1 className="text-4xl font-bold text-red-700">{post?.title}</h1>
    </div>
  );
}
