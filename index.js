require('dotenv').config();
const { ShelbyClient } = require('@shelby-xyz/sdk');
const { AptosClient, AptosAccount, HexString } = require('aptos');
const fs = require('fs');

const NODE_URL = process.env.APTOS_NETWORK === 'testnet' 
    ? "https://fullnode.testnet.aptoslabs.com/v1" 
    : "https://fullnode.mainnet.aptoslabs.com/v1";

const aptosClient = new AptosClient(NODE_URL);
const shelby = new ShelbyClient({
    apiKey: process.env.SHELBY_API_KEY,
    network: process.env.APTOS_NETWORK
});

const userAccount = new AptosAccount(HexString.ensure(process.env.USER_PRIVATE_KEY).toUint8Array());

/**
 * @param {string} filePath - Path to card artwork
 * @param {Object} cardStats - { name, element, attack, defense }
 */
async function mintShelCard(filePath, cardStats) {
    try {
        console.log(`Minting ShelCard: ${cardStats.name}...`);

        // 1. Upload high-res Artwork to Shelby (Permanent)
        const imageBuffer = fs.readFileSync(filePath);
        const uploadResult = await shelby.upload(imageBuffer, {
            name: `card_art_${cardStats.name.replace(/\s+/g, '_')}`,
            expiration: "never", 
            assumeYes: true
        });

        const artworkUrl = `https://gateway.shelby.xyz/blob/${uploadResult.id}`;
        console.log(`🎨 Artwork secured on Shelby: ${uploadResult.id}`);

        // 2. Register Card Stats & Ownership on Aptos
        const payload = {
            type: "entry_function_payload",
            function: `${userAccount.address().hex()}::ShelCard::mint_card`,
            type_arguments: [],
            arguments: [
                cardStats.name,
                cardStats.element,
                cardStats.attack.toString(),
                cardStats.defense.toString(),
                uploadResult.id // Linking Shelby Blob ID to the NFT
            ],
        };

        const txnRequest = await aptosClient.generateTransaction(userAccount.address(), payload);
        const signedTxn = await aptosClient.signTransaction(userAccount, txnRequest);
        const transactionRes = await aptosClient.submitTransaction(signedTxn);

        console.log(`Card minted successfully!`);
        console.log(`Stats: ATK ${cardStats.attack} | DEF ${cardStats.defense}`);
        console.log(`Tx Hash: ${transactionRes.hash}`);

    } catch (error) {
        console.error(" Minting failed:", error.message);
    }
}

// Example Execution:
// mintShelCard('./assets/fire-dragon.png', { name: "Fire Dragon", element: "Fire", attack: 2500, defense: 2000 });

module.exports = { mintShelCard };