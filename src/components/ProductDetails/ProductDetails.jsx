import { useState } from "react";
import useMediaQuery from "../../hooks/useMediaQuery";
import { IoStar } from "react-icons/io5";
import styles from "./ProductDetails.module.css";

import {
    specifications,
    reviews,
} from "../../data/productDetails";

const ProductDetails = ({ description }) => {
    const [activeTab, setActiveTab] = useState("description");
    const isMobile = useMediaQuery();

    const renderContent = (tab) => {
        switch (tab) {
            case "description":
                return (
                    <p>{description}</p>
                );

            case "specifications":
                return (
                    <table>
                        <tbody>
                            {Object.entries(
                                specifications
                            ).map(
                                ([key, value]) => (
                                    <tr key={key}>
                                        <td>{key}</td>
                                        <td>{value}</td>
                                    </tr>
                                )
                            )}
                        </tbody>
                    </table>
                );

            case "reviews":
                return reviews.map(
                    (review) => (
                        <div
                            key={review.id}
                        >
                            <h4>
                                {
                                    review.name
                                }
                            </h4>

                            <p>
                                <IoStar className={styles.star} />
                                {
                                    review.rating
                                }
                                /5
                            </p>

                            <p>
                                {
                                    review.comment
                                }
                            </p>
                        </div>
                    )
                );

            default:
                return null;
        }
    };

    if (isMobile) {
        return (
            <section className={styles.wrapper}>
                {[
                    "description",
                    "specifications",
                    "reviews",
                ].map((tab) => (
                    <div
                        key={tab}
                        className={styles.accordionItem}
                    >
                        <button
                            className={
                                activeTab === tab
                                    ? `${styles.accordionHeader} ${styles.active}`
                                    : styles.accordionHeader
                            }
                            onClick={() =>
                                setActiveTab(
                                    activeTab === tab
                                        ? ""
                                        : tab
                                )
                            }
                        >
                            {tab.charAt(0).toUpperCase() +
                                tab.slice(1)}

                            <span>
                                {activeTab === tab
                                    ? "-"
                                    : "+"}
                            </span>
                        </button>

                        {activeTab === tab && (
                            <div
                                className={
                                    styles.accordionContent
                                }
                            >
                                {renderContent(tab)}
                            </div>
                        )}
                    </div>
                ))
                }
            </section >
        );
    }

    return (
        <section className={styles.wrapper}>
            <div className={styles.tabs}>
                <button
                    className={
                        activeTab === "description"
                            ? styles.active
                            : ""
                    }
                    onClick={() =>
                        setActiveTab(
                            "description"
                        )
                    }
                >
                    Description
                </button>

                <button
                    className={
                        activeTab ===
                            "specifications"
                            ? styles.active
                            : ""
                    }
                    onClick={() =>
                        setActiveTab(
                            "specifications"
                        )
                    }
                >
                    Specifications
                </button>

                <button
                    className={
                        activeTab === "reviews"
                            ? styles.active
                            : ""
                    }
                    onClick={() =>
                        setActiveTab("reviews")
                    }
                >
                    Reviews
                </button>
            </div>

            <div className={styles.content}>
                {renderContent(activeTab)}
            </div>
        </section>
    );
};

export default ProductDetails;