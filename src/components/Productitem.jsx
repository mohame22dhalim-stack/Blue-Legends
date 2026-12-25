import { useContext } from "react";
import { ShopContext } from "../context/shopContextDef";

const ProductItem = ({ image, name, price }) => {
  const { currency } = useContext(ShopContext);
  const imgSrc = Array.isArray(image) ? image[0] : image;

  return (
    <div className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-3.5 transition duration-300 hover:-translate-y-1.5 hover:border-cyan-400/50 hover:bg-white/[0.07]">
      <div className="aspect-square w-full overflow-hidden rounded-2xl bg-[#0A2544]">
        <img
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
          src={imgSrc}
          alt={name}
          loading="lazy"
        />
      </div>
      <p className="pt-3.5 pb-1 text-sm font-bold text-white line-clamp-1">
        {name}
      </p>
      <p className="text-sm font-black text-cyan-300">
        {price} <span className="text-xs font-semibold text-slate-400">{currency}</span>
      </p>
    </div>
  );
};

export default ProductItem;
