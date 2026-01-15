import dotenv from "dotenv";
import { Coset, Networks, PaymentToken } from "@coset-dev/sdk";

dotenv.config();

const oracleAddress = "0xA22248B99ddd30cc2fBAa903ad8d970C135270E7";

const coset = new Coset(
    Networks.MANTLE_TESTNET,
    PaymentToken.USDC,
    oracleAddress,
    process.env.PRIVATE_KEY as `0x${string}`
);

async function main() {
    const data = await coset.read();

    // Update the data
    const newData = await coset.update();

    console.log(data, newData);
}

main();