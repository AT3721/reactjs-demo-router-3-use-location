import { useLocation } from "react-router-dom";
import "../App.css";
import { useNavigate } from "react-router-dom";

function Product() {
    const { state } = useLocation();
    const navigate = new useNavigate();

    function handleReturn() {
        navigate("/");
    }

    return (
        <div className="app-container">
            <h2>Product Page</h2>
            {state && state.categoryId ? (
                <p className="product-info">Id selected: {state.categoryId}</p>
            ) : (
                <p className="product-info">No category selected</p>
            )}
            <button type="button" onClick={handleReturn}>Return</button>
        </div>
    );
}

export default Product;