import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getAllCryptos } from "../api/api";

function Explore() {
  const [cryptos, setCryptos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getAllCryptos()
      .then((data) => setCryptos(data))
      .catch(() => setError("Failed to load cryptocurrencies."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="px-16 py-16">
      <h1 className="text-3xl font-bold mb-10">Explore Crypto</h1>

      {loading && <p className="text-gray-500">Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {!loading && !error && cryptos.length === 0 && (
        <p className="text-gray-500">No cryptocurrencies found.</p>
      )}

      {!loading && cryptos.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-5 font-semibold text-gray-600">Name</th>
                <th className="p-5 font-semibold text-gray-600">Price</th>
                <th className="p-5 font-semibold text-gray-600">24h Change</th>
              </tr>
            </thead>
            <tbody>
              {cryptos.map((coin) => (
                <tr key={coin._id} className="border-t hover:bg-gray-50 transition">
                  <td className="p-5 font-medium">
                    {coin.name} ({coin.symbol})
                  </td>
                  <td className="p-5 font-medium">${coin.price.toLocaleString()}</td>
                  <td className={`p-5 font-medium ${coin.change24h >= 0 ? "text-green-500" : "text-red-500"}`}>
                    {coin.change24h}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Explore;
