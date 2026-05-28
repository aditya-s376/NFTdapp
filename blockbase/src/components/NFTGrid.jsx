/** Shared grid used by MyGallery and GlobalFeed. */
export default function NFTGrid({ items, loading, emptyMessage, showOwner = false }) {
  if (loading) {
    return (
      <div className="nft-grid">
        <p className="empty-state">Scanning chain…</p>
      </div>
    );
  }

  if (!items || items.length === 0) {
    return (
      <div className="nft-grid">
        <p className="empty-state">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="nft-grid">
      {items.map((nft) => (
        <div className="nft-card" key={nft.id}>
          <div className="nft-id">{nft.id}</div>
          <div className="nft-name">{nft.name}</div>
          {showOwner && nft.owner && (
            <div className="nft-owner">
              {nft.owner.substring(0, 8)}…
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
