import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="flex justify-between bg-gray-200 p-4">
      <div>
        <Link to="/">Inicio</Link>
      </div>
      <div>
        <Link to="/cart">Carrito</Link>
        <Link to="/login" className="ml-4">Login</Link>
      </div>
    </nav>
  )
}

export default Navbar
