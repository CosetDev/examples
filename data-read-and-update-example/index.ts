import dotenv from "dotenv";
import { Coset, Networks, PaymentToken } from "@coset-dev/sdk";

dotenv.config();

const privateKey = process.env.PRIVATE_KEY as `0x${string}`;

const coset = new Coset(
    Networks.MANTLE_TESTNET,
    PaymentToken.USDC,
    "0x128AeC01a0103f5c526E69EF3da2C48339971327",
    privateKey
);

async function main() {
    const data = await coset.read();
    console.log("Old Data", data);
    await new Promise(resolve => setTimeout(resolve, 10_000));
    const newData = await coset.update();
    console.log("New Data", newData);
}

main().catch(error => {
    console.error(error);
});
