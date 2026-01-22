import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
     <div className="text-center mt-20">
      <h1 className="text-4xl font-bold mb-6">
        Welcome to Product Catalog
      </h1>
      <Link
        href="/products"
        className="bg-black text-white px-6 py-3 rounded-lg"
      >
        View Products
      </Link>
    </div>
  );
}
