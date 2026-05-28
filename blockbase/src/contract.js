export const CONTRACT_ADDRESS = '0x5298fccfb1b06be17c23f9e3fb7fa2c81a285d3a';

export const ABI = [
  'function ownerOf(uint256 tokenId) view returns (address)',
  'function nextTokenID() view returns (uint256)',
  'function MAX_SUPPLY() view returns (uint256)',
  'function mintPrice() view returns (uint256)',
  'function mint(string name) payable',
  'function getOwnedTokens(address owner) view returns (uint256[])',
  'function getTokenData(uint256 tokenId) view returns (string name, address tokenOwner, uint256 mintedAt)',
  'function owner() view returns (address)',
  'function withdraw()',
  'function transferFrom(address from, address to, uint256 tokenId)',
  'event Minted(address indexed to, uint256 indexed tokenId, string name)',
];

export const SEPOLIA_CHAIN_ID = 11155111;
