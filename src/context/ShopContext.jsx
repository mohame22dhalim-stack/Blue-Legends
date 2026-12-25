import { products } from "../data/academyData";
import { ShopContext } from "./shopContextDef";

const currency = "جنيه";
const deliver_fee = 10;

const ShopContextProvider = ({ children }) => {
  const value = {
    products,
    currency,
    deliver_fee,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
};

export default ShopContextProvider;
