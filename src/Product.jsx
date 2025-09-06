import { useParams } from "react-router-dom";
import { useApp } from "./ContextForApp";
import { products } from "./IphoneProduct";

function Product(){
    const { id } = useParams();
    const { addToCart } = useApp();

    const product = products.find(p => p.id === parseInt(id));

    if (!product) {
        return <div>Товар не найден</div>;
    }

    const handleAddToCart = () => {
        addToCart(product);
    };

    return (
        <div className="product-page">
            <img src={product.image} alt={product.name} className="product-detail-image" />
            <h2>{product.name}</h2>
            <p className="product-price">Цена: {product.price} руб.</p>
            <p>{product.description}</p>
            <button onClick={handleAddToCart} className="add-to-cart-btn">
                Добавить в корзину
            </button>
        </div>
    );
}

export default Product;