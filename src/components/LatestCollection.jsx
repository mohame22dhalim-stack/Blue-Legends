import { useContext } from "react";
import { ShopContext } from "../context/shopContextDef";
import ProductItem from "./Productitem";
import Reveal from "./Reveal";

const LatestCollection = () => {
  const { products } = useContext(ShopContext);
  const latestProducts = Array.isArray(products) ? products.slice(0, 10) : [];

  return (
    <section id="collection" dir="rtl" className="relative py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-xs font-bold text-cyan-300">
            أحدث المنتجات
          </span>
          <h2 className="mt-4 text-3xl sm:text-5xl font-black text-white">
            تشكيلة{" "}
            <span className="bg-gradient-to-r from-cyan-300 to-sky-400 bg-clip-text text-transparent">
              Blue Legends
            </span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            مجموعة مختارة من ملابس وأدوات التدريب المريحة والمناسبة لجميع السباحين.
          </p>
        </Reveal>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
          {latestProducts.map((item) => (
            <ProductItem
              key={item._id}
              image={item.image}
              name={item.name}
              price={item.price}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestCollection;
