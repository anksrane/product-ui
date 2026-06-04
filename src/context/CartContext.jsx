import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(() => {
        try {
            const savedCart = localStorage.getItem('cart');

            return savedCart
                ? JSON.parse(savedCart)
                : [];
        } catch (error) {
            console.error("Invalid cart data in localStorage:", error);
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart))
    }, [cart]);

    useState(()=> {
        console.log(cart);
        console.log(cart.length);
    }, cart);

    return (
        <CartContext.Provider
            value={{
                cart,
                setCart,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export const useCart = () => useContext(CartContext);