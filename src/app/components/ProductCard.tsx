type Props = {
  title: string;
  description: string;
  price: string;
  image: string;
};

export default function ProductCard({ title, description, price, image }: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-4 hover:scale-105 transition">
      <img src={image} alt={title} className="rounded-lg w-full h-48 object-cover" />
      <h2 className="text-lg font-semibold mt-2">{title}</h2>
      <p className="text-gray-600 text-sm">{description}</p>
      <p className="text-green-600 font-bold mt-1">{price}</p>
      <p className="text-blue-500 mt-2">📞  +1 (555) 123-4567</p>
    </div>
  );
}
