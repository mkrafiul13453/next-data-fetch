import ProductCard from "@/component/ProductCard";

const getProducts = async()=>{
    const res = await fetch("http://localhost:5000/products",{cache:"force-cache"});
    return res.json();
}
const ProductPage = async () => {
    const products = await getProducts();
    return (
        <div className="grid grid-cols-3 gap-4 mt-5">
            {products.map((product)=><ProductCard key={product.id} product={product}></ProductCard>)}
        </div>
    );
};

export default ProductPage;