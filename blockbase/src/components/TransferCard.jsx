import { useState } from 'react';

export default function TransferCard({ contract, userAddress }) {
  const [tokenId, setTokenId]       = useState('');
  const [recipient, setRecipient]   = useState('');
  const [status, setStatus]         = useState('');
  const [statusType, setStatusType] = useState('');
  const [loading, setLoading]       = useState(false);

  async function transferNFT() {
    if (!tokenId || !recipient.trim()) {
      setStatus('Fill both fields.');
      setStatusType('err');
      return;
    }

    try {
      setLoading(true);
      setStatus('Waiting for MetaMask…');
      setStatusType('');

      const tx = await contract.transferFrom(userAddress, recipient.trim(), tokenId);
      setStatus('Mining transfer…');
      await tx.wait(1);

      setStatus(`✓ Sent #${tokenId} to ${recipient.substring(0, 6)}…`);
      setStatusType('ok');
      setTokenId('');
      setRecipient('');
    } catch (err) {
      setStatus(err.reason || 'Transfer failed. Do you own this token?');
      setStatusType('err');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card">
      <p className="card-title">Transfer NFT</p>
      <input
        type="number"
        placeholder="Token ID"
        value={tokenId}
        onChange={(e) => setTokenId(e.target.value)}
        disabled={loading}
      />
      <input
        type="text"
        placeholder="Recipient 0x address"
        value={recipient}
        onChange={(e) => setRecipient(e.target.value)}
        disabled={loading}
      />
      <button className="btn" onClick={transferNFT} disabled={loading || !contract}>
        {loading ? 'Sending…' : 'Send →'}
      </button>
      {status && <p className={`status ${statusType}`}>{status}</p>}
    </div>
  );
}
