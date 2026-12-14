import { useNavigate } from "react-router-dom";
import '../App.css';


function Category() {
    const nav = useNavigate();
    const sendDataToProduct = (e) => {
        nav("/product", { state: { categoryId: e.target.value } })
    };

    return (
        <div className="app-container">
            <h2>Select a Category:</h2>
            <select defaultValue="default" onChange={sendDataToProduct}>
                <option value="default" disabled hidden>
                    Choose your car
                </option>
                <option value="1">Honda</option>
                <option value="2">Suzuki</option>
                <option value="3">Yamaha</option>
            </select>
        </div >
    );
}

export default Category;