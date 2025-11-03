import { ReactNode } from "react";

interface CardProps {
  title: string;
  description: string;
  icon?: ReactNode;
}

export default function Card({ title, description, icon }: CardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition flex flex-col items-center text-center space-y-3">
      {icon && <div className="text-blue-600 text-4xl">{icon}</div>}
      <h2 className="text-xl font-semibold text-blue-700">{title}</h2>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}
