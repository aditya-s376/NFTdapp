export default function Header({ userAddress, onConnect }) {
  const short = userAddress
    ? `${userAddress.substring(0, 6)}...${userAddress.slice(-4)}`
    : null;

  return (
    <header className="header">
      <div className="brand">
        <span className="brand-eyebrow">Sepolia Testnet</span>
        <h1 className="brand-name">
          Block<span>Base</span>
        </h1>
      </div>

      <div>
        {short ? (
          <button className="btn btn-connected" disabled>
            {short}
          </button>
        ) : (
          <button className="btn btn-ghost" onClick={onConnect}>
            Connect wallet
          </button>
        )}
      </div>
    </header>
  );
}
