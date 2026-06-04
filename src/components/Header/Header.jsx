import { useCart } from "../../context/CartContext";
import { IoIosCart } from "react-icons/io";

import styles from "./Header.module.css";

const Header = () => {

    const { cart } = useCart();

    console.log(cart.length)

    return (
        <header className={styles.header}>
            <h2 className="logo">
                Product UI
            </h2>

            <div className={styles.cart}>
                <IoIosCart />

                <span>
                    {cart.length}
                </span>
            </div>
        </header>
    );
};

export default Header;