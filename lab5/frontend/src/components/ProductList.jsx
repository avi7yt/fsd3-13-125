const fetchProducts = async () => { 
    const resp = await fetch("https://dummy.json.com/products");
    if (!resp.ok) { 
        throw new Error("Unable to fetch products");
    };
    const data = await resp.json();
    console.log(data);
}

const ProductList = () => { 
    return (
        <>
            <button
                onClick={fetchProducts}
                className="px-3 py-2 bg-pink-600 text-white hover:bg-pink-700">
                Load Products
            </button>
        </>
    )
}
