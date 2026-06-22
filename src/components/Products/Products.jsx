import { useEffect, useState } from "react"
import ProductItem from "./ProductItem";

export default function Products() {
    
    const [products, setProducts] = useState([]);

    useEffect(() => {

        fetch(`${import.meta.env.VITE_API_URL}/products?limit=3`) //Endpoint API
            .then(res => res.json())
            // .then(console.log)
            .then(data => setProducts(data.products));
    }, [])

    return (
        <section className="w-full py-16">
            <div className="w-full px-6 xl:px-0 xl:cw-7xl mx-auto"></div>
            <div>
                <h2 className="text-3xl text-center font-bold mb-6">Produtos</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
                {products.map((item) => (
                    <ProductItem key={item.id} item={item} />
                ))}
            </div>

        </section>


    )
}
