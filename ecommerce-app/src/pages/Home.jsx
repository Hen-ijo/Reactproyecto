import { useState, useEffect } from 'react'
import ProductCard from '../components/ProductCard'

function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((res) => res.json())
      .then((data) => {
        // Filtra solo los productos con id del 1 al 10
        const filteredProducts = data.filter(product => product.id >= 1 && product.id <= 10)
        setProducts(filteredProducts)
        setLoading(false)
      })
      .catch(() => {
        setError(true)
        setLoading(false)
      })
  }, [])

  if (loading) return <p>Cargando productos...</p>
  if (error) return <p>Error al cargar los productos.</p>

  return (
  <div className="grid grid-cols-2 gap-4 p-4">
    {products.slice(0, 10).map((product) => (
      <ProductCard key={product.id} product={product} />
    ))}
  </div>
)

}

export default Home
