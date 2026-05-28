import { useWallet }       from './hooks/useWallet';
import { useContractData } from './hooks/useContractData';

import Header      from './components/Header';
import StatBar     from './components/StatBar';
import AdminPanel  from './components/AdminPanel';
import MintCard    from './components/MintCard';
import TransferCard from './components/TransferCard';
import NFTGrid     from './components/NFTGrid';

export default function App() {
  const { contract, userAddress, isOwner, error, connectWallet } = useWallet();

  const {
    totalSupply, maxSupply, mintPrice,
    myNFTs, globalFeed,
    loadingMy, loadingFeed,
  } = useContractData(contract, userAddress);

  return (
    <div className="page">
      <Header userAddress={userAddress} onConnect={connectWallet} />

      {error && (
        <p className="status err" style={{ marginBottom: '1rem' }}>{error}</p>
      )}

      {isOwner && contract && (
        <AdminPanel contract={contract} />
      )}

      <StatBar
        totalSupply={totalSupply}
        maxSupply={maxSupply}
        mintPrice={mintPrice}
      />

      <div className="two-col">
        <MintCard contract={contract} />
        <TransferCard contract={contract} userAddress={userAddress} />
      </div>

      <div className="card" style={{ marginBottom: '1rem' }}>
        <p className="card-title">Your collection</p>
        <NFTGrid
          items={myNFTs}
          loading={loadingMy}
          emptyMessage={
            userAddress ? 'No NFTs currently owned.' : 'Connect wallet to see your NFTs.'
          }
        />
      </div>

      <div className="card">
        <p className="card-title">Global feed — last 10 mints</p>
        <NFTGrid
          items={globalFeed}
          loading={loadingFeed}
          emptyMessage="No mints found recently."
          showOwner
        />
      </div>
    </div>
  );
}
