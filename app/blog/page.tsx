import Link from "next/link";
import Card from "@/components/Card";

const blogPosts = [
  { slug: "blog-one", title: "Blog One", description: "this is blog one." },
  { slug: "blog-two", title: "Blog Two", description: "this is blog two." },
  { slug: "blog-three", title: "Blog Three", description: "this is blog three." },
  { slug: "blog-four", title: "Blog Four", description: "this is blog four." },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-100 to-red-50 py-16 px-6">
      <div className="max-w-6xl mx-auto text-center space-y-10">
        <h1 className="text-5xl font-extrabold text-red-700">Our Blogs</h1>
        <p className="text-gray-700 max-w-2xl mx-auto">
          Discover articles, tutorials, and insights about Frontend Development,
          Cross-Platform Apps, and modern web technologies 
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 mt-10">
          {blogPosts.map((post) => (
            <Link
              href={`/blog/${post.slug}`}
              key={post.slug}
              className="group transform hover:scale-105 transition duration-300"
            >
              <div className="bg-white shadow-2xl rounded-3xl p-8 h-full flex flex-col justify-between text-center hover:shadow-red-200">
                <h2 className="text-2xl font-bold text-red-700 mb-3 group-hover:text-red-600">
                  {post.title}
                </h2>
                <p className="text-gray-600 mb-6">{post.description}</p>
                <span className="text-red-600 font-semibold group-hover:underline">
                  Read More →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
