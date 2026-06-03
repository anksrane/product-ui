import styles from "./QuantityPicker.module.css";

const QuantityPicker = ({
    quantity,
    setQuantity,
    stock,
}) => {

    const increment = () => {
        if (quantity < stock) {
            setQuantity(prev => prev + 1);
        }
    };

    const decrement = () => {
        if (quantity > 1) {
            setQuantity(prev => prev - 1);
        }
    };

    return (
        <div className={styles.wrapper}>
            <h3>Quantity</h3>

            <div className={styles.controls}>
                <button
                    onClick={decrement}
                    disabled={quantity === 1}
                >
                    -
                </button>

                <span>{quantity}</span>

                <button
                    onClick={increment}
                    disabled={
                        quantity === stock ||
                        stock === 0
                    }
                >
                    +
                </button>
            </div>
        </div>
    );
};

export default QuantityPicker;