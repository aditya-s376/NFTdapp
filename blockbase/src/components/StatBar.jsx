export default function StatBar({ totalSupply, maxSupply, mintPrice }) {
  return (
    <div className="stat-bar">
      <div className="stat-item">
        <span className="stat-label">Total supply</span>
        <span className="stat-value">
          {totalSupply !== null ? `${totalSupply} / ${maxSupply}` : '—'}
        </span>
      </div>
      <div className="stat-item">
        <span className="stat-label">Mint price</span>
        <span className="stat-value">
          {mintPrice !== null ? `${mintPrice} ETH` : '—'}
        </span>
      </div>
    </div>
  );
}
