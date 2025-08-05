import { useCart } from '../context/CartContext'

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

function Cart() {
  const { cart, removeFromCart, clearCart } = useCart()

  if (cart.length === 0) {
    return <p>Tu carrito está vacío.</p>
  }

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Carrito de Compras</h2>
      <ul className="space-y-4">
        {cart.map((item) => (
          <li key={item.id} className="border p-4 rounded flex justify-between items-center">
            <div>
              <p className="font-semibold">{getNombreBonito(item.id)}</p>
              <p>Cantidad: {item.quantity}</p>
              <p>Precio: ${item.price}</p>
            </div>
            <button
              onClick={() => removeFromCart(item.id)}
              className="bg-red-500 text-white px-4 py-2 rounded"
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>
      <button
        onClick={clearCart}
        className="mt-6 bg-gray-800 text-white px-6 py-2 rounded"
      >
        Vaciar Carrito
      </button>
    </div>
  )
}

export default Cart

