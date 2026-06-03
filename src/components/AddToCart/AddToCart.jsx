import styles from "./AddToCart.module.css";

const AddToCart = ({
    disabled,
    onAddToCart,
}) => {
    return (
        <button
            className={styles.button}
            disabled={disabled}
            onClick={onAddToCart}
        >
            Add To Cart
        </button>
    );
};

export default AddToCart;