import { VariantSelector, QuantityPicker, AddToCart, DeliveryEstimate } from '../index';
import styles from "./ProductInfo.module.css";

const ProductInfo = ({
    product,
    currentVariant,
    colors,
    selectedColor,
    setSelectedColor,
    sizes,
    selectedSize,
    setSelectedSize,
    quantity,
    setQuantity,
    handleAddToCart
}) => {
    return (
        <div>
            <h1 className={styles.productName}>{product.title}</h1>

            <p>
                ₹{product.price}
            </p>

            {currentVariant?.stock === 0 && (
                <p>Sold Out</p>
            )}

            {currentVariant?.stock > 0 &&
                currentVariant?.stock <= 2 && (
                    <p>
                        Only {currentVariant.stock} left
                    </p>
                )}

            {currentVariant?.stock > 2 && (
                <p>In Stock</p>
            )}

            <VariantSelector
                colors={colors}
                selectedColor={selectedColor}
                setSelectedColor={setSelectedColor}
                sizes={sizes}
                selectedSize={selectedSize}
                setSelectedSize={setSelectedSize}
            />

            <QuantityPicker
                quantity={quantity}
                setQuantity={setQuantity}
                stock={currentVariant.stock}
            />

            <AddToCart
                disabled={
                    currentVariant.stock === 0
                }
                onAddToCart={handleAddToCart}
            />

            <DeliveryEstimate
                stock={currentVariant.stock}
            />
        </div>
    );
};

export default ProductInfo;