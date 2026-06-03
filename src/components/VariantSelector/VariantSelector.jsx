import styles from "./VariantSelector.module.css";

const VariantSelector = ({
    colors,
    selectedColor,
    setSelectedColor,
    sizes,
    selectedSize,
    setSelectedSize,
}) => {
    return (
        <>
            <h3>Color</h3>

            <div className={styles.colors}>
                {colors.map((color) => (
                    <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={
                            selectedColor === color
                                ? styles.activeColor
                                : styles.colorBtn
                        }
                    >
                        {color}
                    </button>
                ))}
            </div>

            <h3>Size</h3>

            <div className={styles.sizes}>
                {sizes.map((item) => (
                    <button
                        key={item.size}
                        disabled={item.stock === 0}
                        onClick={() =>
                            setSelectedSize(item.size)
                        }
                        className={`
                            ${styles.sizeBtn}
                            ${selectedSize === item.size
                                ? styles.activeSize
                                : ""
                            }
                            ${item.stock === 0
                                ? styles.soldOut
                                : ""
                            }
                        `}
                    >
                        {item.size}

                        {item.stock > 0 &&
                            item.stock <= 2 && (
                                <span>
                                    {" "}
                                    - Only {item.stock} left
                                </span>
                            )}

                        {item.stock === 0 && (
                            <span> - Sold Out</span>
                        )}
                    </button>
                ))}
            </div>
        </>
    );
};

export default VariantSelector;