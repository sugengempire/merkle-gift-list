const axios = require('axios');
const MerkleTree = require('../utils/MerkleTree');
const niceList = require('../utils/niceList.json');

const serverUrl = 'http://localhost:1225';

async function main() {
    // 1. Buat Merkle Tree dari niceList
    const merkleTree = new MerkleTree(niceList);

    // 2. Pilih nama yang ada di dalam niceList (contoh: 'Norman Block')
    const name = 'Norman Block';
    const index = niceList.findIndex(n => n === name);
    
    // 3. Ambil proof untuk nama tersebut
    const proof = merkleTree.getProof(index);

    // 4. Kirim request POST ke server
    const { data: gift } = await axios.post(`${serverUrl}/gift`, {
        name,
        proof,
    });

    console.log({ gift });
}

main();