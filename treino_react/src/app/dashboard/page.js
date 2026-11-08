export default function Dashboard() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-200">
      <div className="bg-white p-10 rounded-xl shadow-lg text-center max-w-md w-full">
        
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Painel do Barbeiro</h1>
        <p className="text-gray-500 mb-8">Login realizado com sucesso. Bem-vindo ao sistema!</p>
        
        <div className="bg-blue-50 border border-blue-200 rounded p-4 mb-6">
          <p className="text-blue-700 font-semibold">Seus próximos agendamentos aparecerão aqui.</p>
        </div>

        {/* Em breve, faremos este botão apagar o cookie e voltar pro login */}
        <button className="w-full bg-red-500 text-white font-bold py-2 px-4 rounded hover:bg-red-600 transition">
          Sair do Sistema
        </button>

      </div>
    </div>
  );
}