# NFTdapp

NFT minting DApp built with a React + Vite frontend and a Solidity ERC-721 contract. The UI connects via MetaMask (EIP-1193) and uses `ethers` to read/mint/transfer NFTs.

The frontend is currently configured for **Sepolia** and a specific deployed contract address.

## Features

- Connect wallet with MetaMask
- Mint an NFT with an on-chain name (max 64 chars)
- View collection stats (total minted / max supply / mint price)
- View your owned NFTs
- View a global feed (last 10 mints)
- Transfer NFTs (ERC-721 `transferFrom`)
- Owner-only admin action: withdraw contract balance

## Project structure

- `blockbase/` — React + Vite frontend
- `solidity_contract/` — Solidity contract source (`NFTbackend.sol`)
- `artifacts/` — compiled contract artifacts (ABI, build info)
- `demo_videos/` — demos / walkthroughs (if present)

## Prerequisites

- Node.js 18+ (recommended)
- MetaMask browser extension
- Sepolia test ETH (for minting + gas)

## Run the frontend (local)

From the repo root:

```bash
cd blockbase
npm install
npm run dev
```

Vite will print a local URL (typically `http://localhost:5173`). Open it, then click **Connect** and ensure MetaMask is on **Sepolia**.

### Production build (optional)

```bash
cd blockbase
npm run build
npm run preview
```

## Contract

The contract lives in `solidity_contract/NFTbackend.sol` and is based on OpenZeppelin `ERC721Enumerable`.

Key behaviors:

- `MAX_SUPPLY = 100`
- Default mint price: `0.001 ether` (owner can update)
- `mint(string name)` mints the next token ID and stores token data (name, owner, minted timestamp)
- `withdraw()` lets the owner withdraw the contract balance

### Frontend contract configuration

The frontend reads the contract settings from:

- `blockbase/src/contract.js`

If you redeploy the contract or change networks, update:

- `CONTRACT_ADDRESS`
- `ABI` (if the interface changes)
- `SEPOLIA_CHAIN_ID` (or replace with your target chain id)

## Troubleshooting

- **“MetaMask not found.”**: install/enable MetaMask.
- **“Switch to Sepolia testnet.”**: change MetaMask network to Sepolia.
- **Mint/transfer fails**: ensure you have enough Sepolia ETH for gas; for transfer, ensure you own the token ID.
- **No NFTs show up**: connect the wallet; the UI fetches owners for minted token IDs and filters to your address.

## Notes

- The app’s “Global feed” uses past `Minted` events; on a fresh deployment with no history, it will be empty until mints occur.
- `artifacts/` contains compiled outputs that can be used by your preferred toolchain (Hardhat/Foundry/Truffle) to redeploy.




