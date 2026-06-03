import { useState } from "react";
import styles from "./ProductGallery.module.css";

const ProductGallery = ({ images, title }) => {
    const [activeIndex, setActiveIndex] = useState(0);

    const activeImage = images[activeIndex];

    return (
        <div className={styles.gallery}>
            <img
                src={activeImage}
                alt={title}
                className={styles.mainImage}
            />
            <div>
                <div className={styles.thumbnails}>
                    {images.map((image, index) => (
                        <button
                            key={index}
                            onClick={() => setActiveIndex(index)}
                            className={`${styles.thumbnailBtn} ${activeIndex === index
                                ? styles.active
                                : ""
                                }`}
                        >
                            <img
                                src={image}
                                alt=""
                                className={styles.thumbnail}
                            />
                        </button>
                    ))}
                </div>
                <div className={styles.dots}>
                    {images.map((_, index) => (
                        <button
                            key={index}
                            className={`${styles.dot}
                            ${activeIndex === index
                                    ? styles.activeDot
                                    : ""
                                }`}
                            onClick={() =>
                                setActiveIndex(index)
                            }
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProductGallery;