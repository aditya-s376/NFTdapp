NFTdapp

Simple NFT minting DApp (front-end + Solidity contract). This repository contains a static front-end, a Solidity contract, and compiled contract artifacts.

Contents
- `nft_minter_redesign.html` — front-end UI to mint NFTs
- `NFTbackend.sol` — Solidity contract for minting NFTs
- `artifacts/` — compiled contract artifacts (JSON)

Quick Preview
Open `nft_minter_redesign.html` in your browser to preview the DApp. For a more reliable local preview (recommended):

```bash
Run from the repository root:
python -m http.server 8000
or using a simple node server:
npx http-server -c-1 .
```
Then open http://localhost:8000/nft_minter_redesign.html

Notes about contracts
- The `NFTbackend.sol` contract is included alongside compiled outputs in `artifacts/`.
- If you want to recompile or deploy, use your preferred toolset (Hardhat, Truffle, Foundry). Example with Hardhat:

```bash
npm install
npx hardhat compile
npx hardhat run --network <network> scripts/deploy.js
```

Publishing
- This repository can be published to GitHub (already configured as `origin` in your local copy).
- To publish the front-end via GitHub Pages: enable Pages in the repository settings and select the `main` branch (or push a `gh-pages` branch).

Troubleshooting
- If you accidentally committed large files ( >100 MB ), GitHub will reject pushes. Remove such files from history or use Git LFS to track them.

License
Add a `LICENSE` file if you want a formal license. Otherwise this repo has no license specified.

---
If you want, I can:
- add a minimal README section with deployment scripts
- create a `scripts/deploy.js` example for Hardhat
- set up GitHub Pages workflow to publish the UI
