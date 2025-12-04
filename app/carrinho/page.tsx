// import Link from "next/link";

// export default function Carrinho() {
//   return (
//     <div>
//         <h1>Esta é a página do Carrinho</h1>
//         </div>
//   );
// }
"use client";
import { useState } from "react";
import { Trash2 } from "lucide-react";
import Link from "next/link";

export default function CartPage() {
  const [cart, setCart] = useState([
    {
      id: 1,
      name: "Bolo de Pote – Brigadeiro",
      price: 12,
      quantity: 1,
      image: "https://via.placeholder.com/90"
    },
    {
      id: 2,
      name: "Coxinha Tradicional",
      price: 8,
      quantity: 2,
      image: "https://via.placeholder.com/90"
    }
  ]);

  const increase = (id: number) => {
    setCart(cart.map(item => 
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    ));
  };

  const decrease = (id: number) => {
    setCart(cart.map(item => 
      item.id === id && item.quantity > 1 
        ? { ...item, quantity: item.quantity - 1 } 
        : item
    ));
  };

  const remove = (id: number) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Carrinho</h1>

      {cart.length === 0 ? (
        <p className="text-gray-500">Seu carrinho está vazio.</p>
      ) : (
        <>
          {cart.map(item => (
            <div
              key={item.id}
              className="flex items-center justify-between bg-white rounded-xl p-3 mb-3 shadow"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 rounded-lg object-cover"
              />

              <div className="flex-1 px-3">
                <h2 className="font-semibold">{item.name}</h2>
                <p className="text-gray-600">R$ {item.price.toFixed(2)}</p>

                <div className="flex items-center mt-2">
                  <button
                    onClick={() => decrease(item.id)}
                    className="px-2 py-1 bg-gray-200 rounded-lg"
                  >
                    -
                  </button>

                  <span className="mx-3">{item.quantity}</span>

                  <button
                    onClick={() => increase(item.id)}
                    className="px-2 py-1 bg-gray-200 rounded-lg"
                  >
                    +
                  </button>
                </div>
              </div>

              <button onClick={() => remove(item.id)}>
                <Trash2 className="text-red-500" />
              </button>
            </div>
          ))}

          <div className="text-right mt-4">
            <h2 className="text-lg font-bold">
              Total: R$ {total.toFixed(2)}
            </h2>
            <button className="mt-3 bg-green-600 text-white w-full py-3 rounded-xl">
              Finalizar Pedido
            </button>
             <Link href="/"> <button>Voltar</button></Link>
          </div>
          
        </>
      )}
    </div>
    
  );
}
