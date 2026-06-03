import { FaTruck } from "react-icons/fa";
import styles from "./DeliveryEstimate.module.css";

const DeliveryEstimate = ({
    stock,
}) => {
    if (stock === 0) return null;

    const today = new Date();

    const startDate = new Date(today);
    startDate.setDate(today.getDate() + 3);

    const endDate = new Date(today);
    endDate.setDate(today.getDate() + 5);

    const formatDate = (date) =>
        date.toLocaleDateString(
            "en-IN",
            {
                month: "short",
                day: "numeric",
            }
        );

    return (
        <p className={styles.delivery}>
            <FaTruck
                className={styles.deliveryIcon} /> Delivery by{" "}
            <strong>
                {formatDate(startDate)}
            </strong>
            {" - "}
            <strong>
                {formatDate(endDate)}
            </strong>
        </p>
    );
};

export default DeliveryEstimate;