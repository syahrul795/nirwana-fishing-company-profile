import React, { useEffect, useState } from "react";
import { categories } from "../../data/products/categoriesData";
import {
  Anchor,
  Briefcase,
  CircleDot,
  Fish,
  FishingRod,
  Package,
  ShoppingBag,
} from "lucide-react";
import PageLoader from "../../components/ui/PageLoader";
import ErrorState from "../../components/ui/ErrorState";
import EmptyState from "../../components/ui/EmptyState";

const icons = {
  Fish,
  CircleDot,
  ShoppingBag,
  FishingRod,
  Briefcase,
  Anchor,
  Package,
};
const ProductsSection = () => {
  const [category, setCategory] = useState("semua");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    const getProductsData = async () => {
      try {
        setLoading(true);
        setError(null);
      const respons = await fetch("/data/productsData.json");
      if(!respons.ok) {
        throw new Error("Gagal mengambil data.");
      }
      const data = await respons.json();
      setProducts(data);
      } catch (err){
        setError(err.message);
      } finally {
        setLoading(false)
      }
    };
    getProductsData();
  }, []);
  const filteredData = category === "semua" ? products : products.filter((product) => product.category === category);
  if(loading) {
    return <PageLoader/>
  }
  if(error) {
    return <ErrorState/>
  }
  if(products.length === 0){
    return <EmptyState/>
  }
  return (
    <section className="container py-16">
      {/* header */}
      <div className="flex flex-col gap-2 items-center text-center mb-8">
        <p className="text-base md:text-lg text-oceanBlue uppercase font-semibold tracking-widest">
          Products
        </p>

        <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-2">
          Perlengkapan Mancing Berkualitas
        </h2>

        <p className="text-sm md:text-base text-softGray leading-relaxed max-w-2xl">
          Nirwana Fishing menyediakan berbagai produk dari brand terpercaya
          dengan kualitas terjamin untuk memenuhi kebutuhan pemancing pemula
          hingga profesional.
        </p>
      </div>
      {/* filter */}
      <div className="flex flex-wrap justify-center gap-4 mb-8 ">
        {categories.map((item) => (
          <button
            key={item.id}
            onClick={() => setCategory(item.value)}
            className={`flex items-center gap-2 py-2 px-4 font-medium border rounded-full  ${category === item.value ? "border-oceanBlue bg-oceanBlue text-white" : " border-deepNavy/30 text-deepNavy hover:border-transparent hover:bg-oceanBlue hover:text-white"} transition-all`}
          >
            <item.icon className="w-5 h-5 md:w-6 md:h-6" />
            <p>{item.category}</p>
          </button>
        ))}
      </div>
      {/* products */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredData.map((item) => {
          const Icon = icons[item.icon]
          return (
            <div className="border border-slate-300 shadow-sm rounded-lg p-1.5">
              <div className="bg-deepNavy/20 rounded-md">
                <img src={item.image} alt={item.title} loading="lazy" className="h-48 w-full object-contain" />
              </div>
              <div className="relative flex flex-col h-full gap-1 items-center p-4">
                <h4 className="text-sm md:text-base uppercase text-oceanBlue font-medium mt-4">
                  {item.category}
                </h4>
                <h3 className="text-base md:text-lg font-bold">{item.title}</h3>
                <p className="text-center text-sm md:text-base text-softGray leading-relaxed line-clamp-1">
                  {item.description}
                </p>
                <div className="flex items-center justify-center absolute top-0 -translate-y-1/2 w-15 h-15 bg-deepNavy border-2 border-whiteSmoke rounded-full ">
                  <Icon className="w-6 h-6 text-whiteSmoke" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ProductsSection;
