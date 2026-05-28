import { useState, useEffect, useCallback } from 'react';
import { ethers } from 'ethers';

export function useContractData(contract, userAddress) {
  const [totalSupply, setTotalSupply] = useState(null);
  const [maxSupply, setMaxSupply]     = useState(null);
  const [mintPrice, setMintPrice]     = useState(null);
  const [myNFTs, setMyNFTs]           = useState([]);
  const [globalFeed, setGlobalFeed]   = useState([]);
  const [loadingMy, setLoadingMy]     = useState(false);
  const [loadingFeed, setLoadingFeed] = useState(false);

  // ── Stats ──────────────────────────────────────────────
  const loadStats = useCallback(async () => {
    if (!contract) return;
    const [supply, max, price] = await Promise.all([
      contract.nextTokenID(),
      contract.MAX_SUPPLY(),
      contract.mintPrice(),
    ]);
    setTotalSupply(supply.toNumber());
    setMaxSupply(max.toNumber());
    setMintPrice(ethers.utils.formatEther(price));
  }, [contract]);

  // ── My gallery ─────────────────────────────────────────
  const loadMyGallery = useCallback(async () => {
    if (!contract || !userAddress) return;
    setLoadingMy(true);
    try {
      const supply = (await contract.nextTokenID()).toNumber();
      if (supply === 0) { setMyNFTs([]); return; }

      // fetch all owners in parallel, filter to user
      const ownerPromises = Array.from({ length: supply }, (_, i) =>
        contract.ownerOf(i).catch(() => null)
      );
      const owners = await Promise.all(ownerPromises);

      const ownedIds = owners.reduce((acc, addr, id) => {
        if (addr && addr.toLowerCase() === userAddress.toLowerCase()) acc.push(id);
        return acc;
      }, []);

      const details = await Promise.all(ownedIds.map((id) => contract.getTokenData(id)));

      setMyNFTs(
        ownedIds.map((id, i) => ({
          id,
          name: details[i].name,
        }))
      );
    } catch (err) {
      console.error('loadMyGallery:', err);
    } finally {
      setLoadingMy(false);
    }
  }, [contract, userAddress]);

  // ── Global feed ────────────────────────────────────────
  const loadGlobalFeed = useCallback(async () => {
    if (!contract) return;
    setLoadingFeed(true);
    try {
      const filter = contract.filters.Minted();
      const events = await contract.queryFilter(filter, -50000);
      const recent = events.slice(-10).reverse();
      setGlobalFeed(
        recent.map((e) => ({
          id:    e.args.tokenId.toNumber(),
          name:  e.args.name,
          owner: e.args.to,
        }))
      );
    } catch (err) {
      console.error('loadGlobalFeed:', err);
    } finally {
      setLoadingFeed(false);
    }
  }, [contract]);

  // ── Initial load ───────────────────────────────────────
  useEffect(() => {
    if (!contract) return;
    loadStats();
    loadGlobalFeed();
    if (userAddress) loadMyGallery();
  }, [contract, userAddress, loadStats, loadGlobalFeed, loadMyGallery]);

  // ── Live event listener ────────────────────────────────
  useEffect(() => {
    if (!contract) return;
    const refresh = () => { loadStats(); loadGlobalFeed(); loadMyGallery(); };
    contract.on('Minted', refresh);
    return () => { contract.off('Minted', refresh); };
  }, [contract, loadStats, loadGlobalFeed, loadMyGallery]);

  return {
    totalSupply, maxSupply, mintPrice,
    myNFTs, globalFeed,
    loadingMy, loadingFeed,
    reload: () => { loadStats(); loadMyGallery(); loadGlobalFeed(); },
  };
}
