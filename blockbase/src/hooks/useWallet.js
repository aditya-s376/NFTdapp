import { useState, useEffect, useCallback } from 'react';
import { ethers } from 'ethers';
import { CONTRACT_ADDRESS, ABI, SEPOLIA_CHAIN_ID } from '../contract';

export function useWallet() {
  const [provider, setProvider]       = useState(null);
  const [signer, setSigner]           = useState(null);
  const [contract, setContract]       = useState(null);
  const [userAddress, setUserAddress] = useState(null);
  const [isOwner, setIsOwner]         = useState(false);
  const [error, setError]             = useState('');

  const buildContract = useCallback((signerOrProvider) =>
    new ethers.Contract(CONTRACT_ADDRESS, ABI, signerOrProvider),
  []);

  const connectWallet = useCallback(async () => {
    if (!window.ethereum) { setError('MetaMask not found.'); return; }

    try {
      const web3Provider = new ethers.providers.Web3Provider(window.ethereum);
      await web3Provider.send('eth_requestAccounts', []);

      const network = await web3Provider.getNetwork();
      if (network.chainId !== SEPOLIA_CHAIN_ID) {
        setError('Switch to Sepolia testnet.');
        return;
      }

      const web3Signer  = web3Provider.getSigner();
      const address     = await web3Signer.getAddress();
      const ctr         = buildContract(web3Signer);
      const contractOwner = await ctr.owner();

      setProvider(web3Provider);
      setSigner(web3Signer);
      setContract(ctr);
      setUserAddress(address);
      setIsOwner(address.toLowerCase() === contractOwner.toLowerCase());
      setError('');
    } catch (err) {
      setError(err.message || 'Connection failed.');
    }
  }, [buildContract]);

  // Handle account / network changes from MetaMask
  useEffect(() => {
    if (!window.ethereum) return;

    const handleAccountsChanged = async (accounts) => {
      if (accounts.length === 0) {
        // Disconnected
        setSigner(null);
        setContract(null);
        setUserAddress(null);
        setIsOwner(false);
        return;
      }

      // Switched account — re-derive signer from the existing provider
      if (provider) {
        const web3Signer  = provider.getSigner();
        const address     = accounts[0];
        const ctr         = buildContract(web3Signer);
        const contractOwner = await ctr.owner();

        setSigner(web3Signer);
        setContract(ctr);
        setUserAddress(address);
        setIsOwner(address.toLowerCase() === contractOwner.toLowerCase());
      }
    };

    const handleChainChanged = () => window.location.reload();

    window.ethereum.on('accountsChanged', handleAccountsChanged);
    window.ethereum.on('chainChanged', handleChainChanged);

    return () => {
      window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
      window.ethereum.removeListener('chainChanged', handleChainChanged);
    };
  }, [provider, buildContract]);

  return { provider, signer, contract, userAddress, isOwner, error, connectWallet };
}
