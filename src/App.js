import './App.cssw'
import { useEffect, useState } from 'react';

function App() {
  const [search, setSearch] = useState('');
  const [crypto, setCrypto] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=inr&order=market_cap_desc&per_page=100&page=1&sparkline=false')
      .then((res) => res.json())
      .then((data) => {
        setCrypto(data);
        setLoading(false);
      })
      .catch((err) => {
        setError('Failed to fetch data');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  const formatNumber = (num) => {
    return num ? num.toLocaleString() : 'N/A';
  };

  return (
    <div className="App">
      <h1>All Crypto currencies</h1>
      <input
        type="text"
        placeholder="Search..."
        onChange={(e) => setSearch(e.target.value)}
      />
      <table>
        <thead>
          <tr>
            <th>Rank</th>
            <th>Name</th>
            <th>Symbol</th>
            <th>Market Cap</th>
            <th>Price</th>
            <th>Available Supply</th>
            <th>Volume (24hrs)</th>
          </tr>
        </thead>
        <tbody>
          {crypto
            .filter((val) => val.name.toLowerCase().includes(search.toLowerCase()))
            .map((val) => (
              <tr key={val.id}>
                <td className="rank">{val.market_cap_rank}</td>
                <td className="logo">
                  <a href={val.website_url} target="_blank" rel="noopener noreferrer">
                    <img src={val.image} alt="logo" width="30px" />
                  </a>
                  <p>{val.name}</p>
                </td>
                <td className="symbol">{val.symbol}</td>
                <td>₹{formatNumber(val.market_cap)}</td>
                <td>₹{val.current_price ? val.current_price.toFixed(2) : 'N/A'}</td>
                <td>{formatNumber(val.circulating_supply)}</td>
                <td>{formatNumber(val.total_volume)}</td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;