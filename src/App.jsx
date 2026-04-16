import { useCryptoData } from './useCryptoData';

function App() {
  const { data, loading, error } = useCryptoData();

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8 font-sans">
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-emerald-400">CryptoPulse Dashboard</h1>
        <p className="text-gray-400 mt-2">Live Top 10 Cryptocurrencies by Market Cap</p>
      </header>

      {/* Loading & Error States */}
      {loading && <p className="text-xl animate-pulse text-emerald-400">Fetching live market data...</p>}
      {error && <p className="text-red-500 text-xl bg-red-900/20 p-4 rounded-lg">Error: {error}</p>}

      {/* The Crypto Grid */}
      {!loading && !error && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {data.map((coin) => (
            <div key={coin.id} className="bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700 hover:border-emerald-400 transition-all hover:-translate-y-1">
              <div className="flex items-center gap-4 mb-4">
                <img src={coin.image} alt={coin.name} className="w-12 h-12" />
                <div>
                  <h2 className="text-lg font-bold">{coin.name}</h2>
                  <span className="text-xs font-semibold tracking-wider text-gray-400 uppercase">{coin.symbol}</span>
                </div>
              </div>
              <div className="mt-4">
                <p className="text-2xl font-bold">${coin.current_price.toLocaleString()}</p>
                <p className={`text-sm mt-2 font-medium ${coin.price_change_percentage_24h >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                  {coin.price_change_percentage_24h >= 0 ? '▲' : '▼'} {Math.abs(coin.price_change_percentage_24h).toFixed(2)}% (24h)
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;