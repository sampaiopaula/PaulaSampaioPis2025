import Link from "next/link";
import { ShoppingCart } from "lucide-react"; // ícone moderno

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-purple-200">

      {/* HEADER */}
      <header className="w-full bg-white shadow-md">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">

          {/* LOGO */}
          <h1 className="text-2xl font-bold text-purple-700 cursor-pointer">
            Meu Salão ✨
          </h1>

          {/* MENU */}
          <nav className="flex items-center gap-6 text-purple-700 font-medium">
            <Link href="/produtos" className="hover:text-purple-900 transition">
              Produtos
            </Link>

            <Link href="/login" className="hover:text-purple-900 transition">
              Entrar
            </Link>

            {/* CARRINHO */}
            <Link href="/carrinho" className="relative">
              <ShoppingCart className="w-6 h-6 text-purple-700 hover:text-purple-900 transition" />
              
              {/* contador (opcional) */}
              <span className="absolute -top-2 -right-2 bg-purple-600 text-white text-xs px-2 py-0.5 rounded-full">
                0
              </span>
            </Link>
          </nav>
        </div>
      </header>

      {/* CONTEÚDO */}
      <main className="max-w-5xl mx-auto px-4 py-10">

        {/* BANNER */}
        <div className="bg-white rounded-3xl shadow-xl p-6 mb-10">
          <h2 className="text-2xl font-semibold text-purple-700 text-center">
            Bem-vinda ao seu salão favorito 💖
          </h2>
          <p className="text-center mt-2 text-gray-700">
            Agende serviços, veja promoções e cuide da sua beleza.
          </p>
        </div>

        {/* SERVIÇOS */}
        <h3 className="text-xl font-bold text-purple-700 mb-4">Nossos Serviços</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* CARD 1 */}
          <div className="bg-white rounded-xl shadow-lg p-5 hover:scale-105 transition cursor-pointer">
            <h4 className="text-lg font-semibold text-purple-700">💅 Unhas</h4>
            <p className="text-gray-700 mt-2">Manicure, pedicure e alongamentos.</p>
          </div>

          {/* CARD 2 */}
          <div className="bg-white rounded-xl shadow-lg p-5 hover:scale-105 transition cursor-pointer">
            <h4 className="text-lg font-semibold text-purple-700">💇 Cabelos</h4>
            <p className="text-gray-700 mt-2">Corte, escova, tintura e hidratação.</p>
          </div>

          {/* CARD 3 */}
          <div className="bg-white rounded-xl shadow-lg p-5 hover:scale-105 transition cursor-pointer">
            <h4 className="text-lg font-semibold text-purple-700">👁️ Sobrancelhas</h4>
            <p className="text-gray-700 mt-2">Designer, henna e manutenção.</p>
          </div>

        </div>

        {/* BOTÃO AGENDA */}
        <div className="text-center mt-10">
          <Link
            href="/agendar"
            className="bg-purple-600 text-white px-6 py-3 rounded-xl shadow-md hover:bg-purple-700 transition font-semibold"
          >
            Agendar Agora ✨
          </Link>
        </div>
       
      </main>
      
    </div>
  );
}

   
//     <div>
//       <button type="submit">Entrar</button>
//        <Link href="./login">Logar</Link>
          
//         </div>
//   );
// }
