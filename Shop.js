
import React from "react";
import ProductCard from "../components/ProductCard";

const products = [
  { id: 1, name: "Antivirus Software", price: "$20" },
  { id: 2, name: "VPN Subscription", price: "$10" },
  { id: 3, name: "Premium Tools", price: "$30" },
];

const Shop = () => {
  return (
    <div className="container">
      <h2>Shop</h2>
      <div className="flex">
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
};

export default Shop;
