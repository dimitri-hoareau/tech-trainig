import { useState, useEffect } from 'react'

type Product = {
  id: number;
  name: string;
};

function ProductList() {
  const [products, setProducts] = useState<Product[]>([])
  const [onLoad, setOnload] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [refresh, setRefresh] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
        setOnload(true)
        const url = "http://localhost:8001/api/products/";
        try {
          const response = await fetch(url);
          if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
          }

          const data = await response.json();
          setProducts(data);
                  
        } catch (error) {
          if (error instanceof Error) {
            console.error(error.message)
            setError(error.message)
          }
        } finally {
          setOnload(false)
        }
      }

    fetchData();
  }, [refresh]);

  const handleRefresh = () => {
    setRefresh(!refresh)
  }

  return (
    <>
      <h1>Products</h1>
      {onLoad && <p>loading...</p>}
      {error && <p style={{color: 'red'}}>{error}</p>}
      {products.map(product => (
        <p key={product.id}>{product.name}</p>
      ))}

      <div onClick={handleRefresh}>
         refresh
      </div>
    </>
  )
}

export default ProductList
