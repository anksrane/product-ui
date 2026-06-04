import { useEffect, useState } from "react";
import { getProduct } from "../services/productService";

import { ProductGallery, ProductInfo, ProductDetails, Loader, Toast } from "../components/index";

import styles from "./ProductPage.module.css";

import { getProductImages } from "../data/productImages";
import { variants } from "../data/mockVariants";

import { useCart } from "../context/CartContext";
import { useSearchParams } from "react-router-dom";

const ProductPage = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const { cart, setCart } = useCart();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [selectedColor, setSelectedColor] = useState(searchParams.get("color") || "Blue");
    const [selectedSize, setSelectedSize] = useState(searchParams.get("size") || "M");
    const [quantity, setQuantity] = useState(1);
    const [showMessage, setShowMessage] = useState(false);

    // Get all colors
    const colors = [
        ...new Set(
            variants.map((item) => item.color)
        ),
    ];

    // Get sizes available in selected color
    const sizes = variants
        .filter(
            (item) =>
                item.color === selectedColor
        );

    // Find Exact Vairnt by matching color, size
    const currentVariant = variants.find(
        (variant) =>
            variant.color === selectedColor &&
            variant.size === selectedSize
    );

    // Fetch Product from Fake API
    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const data = await getProduct();
                setProduct(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, []);

    // Set available size on color change
    useEffect(() => {
        const colorVariants =
            variants.filter(
                item =>
                    item.color === selectedColor
            );

        const sizeStillValid =
            colorVariants.some(
                item =>
                    item.size === selectedSize
            );

        if (!sizeStillValid) {
            const firstAvailable =
                colorVariants.find(
                    item => item.stock > 0
                );

            setSelectedSize(
                firstAvailable?.size ||
                colorVariants[0]?.size
            );
        }
    }, [
        selectedColor,
        selectedSize,
    ]);

    // Reset Quantity when size/color change
    useEffect(() => {
        setQuantity(1);
    }, [selectedColor, selectedSize]);

    // set Params when color, size change
    useEffect(() => {
        setSearchParams({
            color: selectedColor,
            size: selectedSize,
        });
    }, [
        selectedColor,
        selectedSize,
        setSearchParams,
    ]);

    // Add to Cart Functionality
    const handleAddToCart = () => {
        setCart((prev) => {

            const existingItem =
                prev.find(
                    (item) =>
                        item.productId === product.id &&
                        item.color === selectedColor &&
                        item.size === selectedSize
                );

            if (existingItem) {
                return prev.map((item) =>
                    item.productId === product.id &&
                        item.color === selectedColor &&
                        item.size === selectedSize
                        ? {
                            ...item,
                            quantity:
                                item.quantity +
                                quantity,
                        }
                        : item
                );
            }

            return [
                ...prev,
                {
                    productId: product.id,
                    title: product.title,
                    image: product.image,
                    price: product.price,
                    color: selectedColor,
                    size: selectedSize,
                    quantity,
                },
            ];
        });

        setShowMessage(true);

        setTimeout(() => {
            setShowMessage(false);
        }, 2000);        
    };

    if (loading) return <Loader />;

    if (error) return <h2>{error}</h2>;

    return (
        <>
            <div className={styles.page}>
                <div className={styles.layout}>
                    <ProductGallery
                        images={getProductImages(product.image)}
                        title={product.title}
                    />

                    <ProductInfo
                        product={product}
                        currentVariant={currentVariant}
                        colors={colors}
                        selectedColor={selectedColor}
                        setSelectedColor={setSelectedColor}
                        sizes={sizes}
                        selectedSize={selectedSize}
                        setSelectedSize={setSelectedSize}
                        quantity={quantity}
                        setQuantity={setQuantity}
                        handleAddToCart={handleAddToCart}
                    />

                </div>
                <ProductDetails
                    description={product.description}
                />
                {
                    showMessage && (
                        <Toast
                            message="Product added to cart"
                        />
                    )
                }                
            </div>
        </>
    );
};

export default ProductPage;