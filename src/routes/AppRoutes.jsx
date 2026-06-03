import {
    Routes,
    Route,
    Navigate,
} from "react-router-dom";

import ProductPage from "../pages/ProductPage";

const AppRoutes = () => {
    return (
        <Routes>
            <Route
                path="/product-detail"
                element={<ProductPage />}
            />

            <Route
                path="*"
                element={
                    <Navigate
                        to="/product-detail"
                        replace
                    />
                }
            />
        </Routes>
    );
};

export default AppRoutes;