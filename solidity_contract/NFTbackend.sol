// SPDX-License-Identifier: MIT
pragma solidity ^0.8.10;


import "@openzeppelin/contracts/token/ERC721/extensions/ERC721Enumerable.sol";


contract NFTbackend is ERC721Enumerable {

    uint public constant MAX_SUPPLY = 100; 
    address public owner;
    uint private _next_token_id;
    uint private _mint_price = 0.001 ether;
    
    
    constructor() ERC721("NFTbackend", "NFTB"){
        owner = msg.sender;
    }

    struct tokenData{
        string name;
        address token_owner;
        uint minted_at;
    }
    mapping (uint => tokenData) private _tokendata;
    

    event Minted(address indexed to, uint indexed tokenID, string name);
    event MintedPriceUPD(uint old_price, uint new_price);

    modifier onlyOwner(){
        require( msg.sender == owner , " ur not the owner bro");
        _;
    }

    
    function _update(address to, uint256 tokenId, address auth)
        internal override(ERC721Enumerable) returns (address)
    {
        address from = super._update(to, tokenId, auth);
        if (_tokendata[tokenId].minted_at != 0) {
            _tokendata[tokenId].token_owner = to;
        }
        return from;
    }

    
    function _increaseBalance(address account, uint128 amount)
        internal override(ERC721Enumerable)
    {
        super._increaseBalance(account, amount);
    }

    function mint( string calldata name) external payable{
        require(msg.value >= _mint_price, "insufficient wei sent");
        require( bytes(name).length > 0, "name cannot be empty");
        require( bytes(name).length <=64, "name too long");
        require(_next_token_id < MAX_SUPPLY, "max supply of nfts reached");

        uint tokenId = _next_token_id;
        _next_token_id++;

        _safeMint(msg.sender, tokenId);

        _tokendata[tokenId] = tokenData({
            name : name,
            token_owner : msg.sender,
            minted_at : block.timestamp
        });
        

        uint extra = msg.value - _mint_price;
        if (extra > 0){
            (bool refunded,) = payable(msg.sender).call{value : extra}("");
            require(refunded, "refund failed");
        }
        emit Minted(msg.sender, tokenId, name);
    }

    function setMintPrice(uint newprice) external onlyOwner{
        emit MintedPriceUPD(_mint_price, newprice);
        _mint_price = newprice;
    }

    function withdraw() external onlyOwner{
        uint balance = address(this).balance;
        require(balance > 0, "no balance");
        (bool sent, ) = payable(owner).call{value : balance}("");
        require(sent, "withdrawal failed");
    }

    
    function getOwnedTokens(address _owner) external view returns(uint[] memory){
        uint count = balanceOf(_owner);
        uint[] memory ids = new uint[](count);
        for (uint i = 0; i < count; i++) {
            ids[i] = tokenOfOwnerByIndex(_owner, i);
        }
        return ids;
    }

    function getTokenData(uint tokenId) external view returns(string memory name, address tokenOwner, uint mintedAt){
        ownerOf(tokenId);
        tokenData memory d = _tokendata[tokenId];
        return(d.name, d.token_owner, d.minted_at);
    }

    function nextTokenID() external view returns(uint){
        return _next_token_id;
    }
    function mintPrice() external view returns(uint){
        return _mint_price;
    }

    // boilerplate for erc721enumerable
    function supportsInterface(bytes4 interfaceId)
        public view override(ERC721Enumerable) returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }
}