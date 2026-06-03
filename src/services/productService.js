export const getProduct = async () => {
    const response = await fetch(
        "https://fakestoreapi.com/products/2"
    );

    if(!response.ok){
        throw new Error("Failed to fetch product");
    }

    return response.json();
}