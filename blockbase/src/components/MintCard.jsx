import { useState } from 'react';

export default function MintCard({ contract }) {
  const [name, setName]           = useState('');
  const [status, setStatus]       = useState('');
  const [statusType, setStatusType] = useState('');
  const [loading, setLoading]     = useState(false);

  async function mintNFT() {
    if (!name.trim()) { setStatus('Enter a name.'); setStatusType('err'); return; }

    try {
      setLoading(true);
      setStatus('Waiting for MetaMask…');
      setStatusType('');

      const price = await contract.mintPrice();
      const tx = await contract.mint(name.trim(), { value: price });

      setStatus('Mining transaction…');
      await tx.wait();

      setStatus('✓ Minted successfully.');
      setStatusType('ok');
      setName('');
    } catch (err) {
      setStatus(err.reason || 'Transaction failed.');
      setStatusType('err');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card">
      <p className="card-title">Mint NFT</p>
      <input
        type="text"
        placeholder="Name your NFT (max 64 chars)"
        maxLength={64}
        value={name}
        onChange={(e) => setName(e.target.value)}
        disabled={loading}
      />
      <button className="btn" onClick={mintNFT} disabled={loading || !contract}>
        {loading ? 'Minting…' : 'Mint →'}
      </button>
      {status && <p className={`status ${statusType}`}>{status}</p>}
    </div>
  );
}
