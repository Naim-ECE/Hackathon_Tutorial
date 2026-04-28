import { useState, useEffect } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const fetchUsers = async () => {
    const response = await fetch("http://localhost:3000/users");
    const data = await response.json();
    console.log(data);
    setUsers(data);
  };

  const fetchProducts = async () => {
    const response = await fetch("http://localhost:3000/products");
    const data = await response.json();
    console.log(data);
    setProducts(data);
  };

  useEffect(() => {
    fetchUsers();
    fetchProducts();
  }, []);

  return (
    <>
      <div>Users</div>
      {users.map((user) => {
        return <p key={user.id}>{user.name}</p>;
      })}
      <div>Products</div>
      {products.map((product, index) => {
        return (
          <p key={index}>
            {product.name} - {product.price}
          </p>
        );
      })}
    </>
  );
}

export default App;
