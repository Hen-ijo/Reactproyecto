import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { getNombreBonito } from '../utils/productInfo'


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

const getDescripcionBonita = (id) => {
  const descripciones = {
    1: "Pulsera elegante para cualquier ocasión.",
    2: "Arito pequeño y delicado, ideal para el día a día.",
    3: "Cadenita fina y resistente.",
    4: "Anillo de diseño exclusivo y moderno.",
    5: "Collar que complementa tu estilo.",
    6: "Alhajero práctico para guardar tus joyas.",
    7: "Broche con detalles artesanales.",
    8: "Dije personalizado para regalar.",
    9: "Tobillera cómoda y ajustable.",
    10: "Piercing seguro y cómodo.",
  };
  return descripciones[id] || "Descripción no disponible.";
};

function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const { addToCart } = useCart()

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data)
        setLoading(false)
      })
  }, [id])

  if (loading) return <p>Cargando...</p>
  if (!product) return <p>Producto no encontrado</p>

  return (
    <div className="p-4">
      <h1>{getNombreBonito(product.id)}</h1>
      <p>{getDescripcionBonita(product.id)}</p>
      <p>${product.price}</p>
      <button onClick={() => addToCart(product)}>Agregar al carrito</button>
    </div>
  )
}

export default ProductDetail
