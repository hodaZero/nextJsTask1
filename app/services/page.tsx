import Card from "@/components/Card";

export default function ServicesPage() {
  const services = [
    {
      title: "Web Development",
      description:
        "Building responsive and high-performance websites using modern technologies.",
    },
    {
      title: "UI/UX Design",
      description:
        "Designing intuitive and visually appealing interfaces for better user experience.",
    },
    {
      title: "SEO Optimization",
      description:
        "Improving website visibility and performance on search engines.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-100 to-red-50 py-16 px-6">
      <div className="max-w-6xl mx-auto text-center space-y-10">
        <h1 className="text-5xl font-extrabold text-red-700">My Services</h1>
        <p className="text-gray-700 max-w-2xl mx-auto">
          I offer a range of professional services to help you build, design, and grow your digital presence.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 mt-10">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white shadow-2xl rounded-3xl p-10 hover:shadow-red-200 hover:scale-105 transition duration-300"
            >
              <h2 className="text-2xl font-bold text-red-700 mb-4">
                {service.title}
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
