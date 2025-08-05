import { useCart } from '../context/CartContext'
import { Link } from 'react-router-dom'

const getNombreBonito = (id) => {
  const nombres = {
    1: "Pulsera",
    2: "Arito",
    3: "Cadenita",
    4: "Anillo",
    5: "Collar",
    6: "Alhajero",
    7: "Broche",
    8: "Dije",
    9: "Tobillera",
    10: "Piercing",
  };
  return nombres[id] || "Producto";
};

function ProductCard({ product }) {
  const { addToCart } = useCart()

  return (
    <div className="border p-4 rounded">
      <h2>{getNombreBonito(product.id)}</h2>
      <p>${product.price}</p>
      <button onClick={() => addToCart(product)}>Agregar al carrito</button>
      <Link to={`/product/${product.id}`}>Ver detalles</Link>
    </div>
  )
}

export default ProductCard
