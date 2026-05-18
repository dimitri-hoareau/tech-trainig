import { useState } from 'react'
import './App.css'
import ProductList from './components/ProductList'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Hello</h1>
      <p>{count}</p>
      <ProductList/>
    </>
  )
}

export default App
