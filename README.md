🚀 ShelMeme: Decentralized Meme Launchpad
ShelMeme is a decentralized platform for hosting and verifying the provenance of memes. Built on the Shelby Protocol for high-speed storage and the Aptos Blockchain for immutable ownership records, ShelMeme ensures your creative content lives forever and its origin is never in doubt.

✨ Core Features
Ultra-Fast Content Delivery: Leverages Shelby’s dedicated fiber network to serve high-bitrate memes and GIFs with millisecond latency.
Permanent "Legacy" Storage: Utilizes the expiration: never configuration, ensuring viral memes are never deleted due to centralized server shutdowns.
On-chain Provenance: Automatically registers the unique Shelby Blob ID to the Aptos Blockchain to establish "First-to-Create" proof.
Optimized for Viral Read-Loads: Built specifically for the high-bandwidth demands of viral content using Shelby’s read-heavy optimized architecture.

🛠️ Tech Stack
Storage Layer: Shelby Protocol (Decentralized Hot Storage)
Settlement Layer: Aptos (Testnet/Mainnet)
Environment: Node.js (JavaScript)
Key Libraries: @shelby-xyz/sdk, aptos, dotenv

📦 Installation
Clone the Repository:
```bash
git clone https://github.com/trancuong1199/ShelMeme.git
cd ShelMeme
```
Install Dependencies:

npm install
Configure Environment Variables:
Create a .env file in the root directory and add your credentials:
```bash
SHELBY_API_KEY=your_api_key_here
SHELBY_SECRET=your_secret_here
APTOS_NETWORK=testnet
USER_PRIVATE_KEY=your_aptos_private_key_here
```
🚀 How to Launch a Meme
To broadcast a new meme to the ecosystem:

Place your image/GIF file in the project folder.
Update the file path in index.js:
```bash
launchMeme('./your-meme-file.gif', 'Epic Doge');
```
Execute the launch script:
```bash
node index.js
```

🏗️ Technical Architecture
Blob Ingestion: Reads the meme file as a Buffer for processing.
Decentralized Storage: The ShelbyClient uploads the data to Shelby Storage Providers (SPs), returning a unique Blob ID.
Blockchain Settlement: The script triggers an atomic transaction on Aptos, linking the User's Wallet to the Blob ID.
Global Gateway: Memes are served via Shelby’s high-performance gateway, bypassing traditional CDN bottlenecks.
