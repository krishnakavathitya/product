import { products } from "@/app/data/products"
import Link from "next/link";
import { notFound } from "next/navigation";


export function generateStaticParams(){
    return products.map((product)=>(
        { 
            id: product.id,
        }
    ));
}
export async function generateMetadata({ params }) {
  const { id } = await params;

  const product = products.find((p) => p.id === id);

  if (!product) return {};

  return {
    title: product.name,
    description: product.description,
  };
}
export default async function ProductDetails({ params }) {
  const { id } = await params; 
  const product = products.find(
    (item) => item.id === id
  );

  if (!product) {
    notFound();
  }

    return(
        <div className="bg-white rounded-xl shadow-md max-w-5xl mx-auto my-6 p-4 md:p-6">
  
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center ">


    <div className="w-full h-64 sm:h-72 md:h-96 flex items-center justify-center overflow-hidden rounded-lg ">
      <img
        src={product.image}
        alt={product.name}
        className="max-h-full max-w-full object-contain transition-transform duration-300 hover:scale-95"
      />
    </div>

   
    <div>
      <h1 className="text-2xl sm:text-3xl font-bold">
        {product.name}
      </h1>

      <p className="text-gray-600 mt-3 text-sm sm:text-base">
        {product.description}
      </p>

      <p className="text-xl sm:text-2xl font-semibold mt-4">
        ₹{product.price}
      </p>

      <Link
        href="/products"
        className="
          inline-flex items-center
          mt-6 px-5 py-2.5
          text-sm font-medium
          text-white bg-blue-600
          rounded-lg
          hover:bg-blue-700
          transition
        "
      >
        ← Back to Products
      </Link>
    </div>

  </div>
</div>

    )
}