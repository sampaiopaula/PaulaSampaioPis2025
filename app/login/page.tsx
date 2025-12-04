import Link from 'next/link';


export default function Login() {
    return (
         <div className="min-h-screen bg-gradient-to-br from-pink-200 via-purple-200 to-pink-100 flex items-center justify-center px-4">
      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl">
        
        {/* TÍTULO */}
        <h1 className="text-3xl font-bold text-center text-purple-700 mb-6">
          Meu Salão ✨
        </h1>

        {/* FORM */}
        <form className="space-y-4">
          <div>
            <label className="block text-purple-700 font-medium mb-1">
              E-mail
            </label>
            <input
              type="email"
              id="email"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
              placeholder="Digite seu e-mail"
            />
          </div>

          <div>
            <label className="block text-purple-700 font-medium mb-1">
              Senha
            </label>
            <input
              type="password"
              id="password"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
              placeholder="Digite sua senha"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700 transition text-white font-semibold py-2 rounded-lg"
          >
            Entrar
          </button>
        </form>

        {/* LINK VOLTAR */}
        <div className="text-center mt-4">
          <Link
            href="/"
            className="text-purple-700 underline hover:text-purple-900 transition"
          >
            Voltar para Home
          </Link>
        </div>
      </div>
    </div>
  );
}

//         <div>
//             <form action="">
//                 <label htmlFor="">E-mail</label>
//                 <input type="email" name="email" id="email"/>
//                 <label htmlFor="">Senha</label>
//                 <input type="password" name="password" id="password"/>
//                 <Link href='./telainicial'><button type="submit">Entrar</button></Link>

//                  <Link href="/">Voltar para Home</Link>
//             </form>
//         </div>
//     )
// }