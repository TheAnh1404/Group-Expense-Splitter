import { Networks } from "@stellar/stellar-sdk";

// These should be in .env but hardcoded for the testnet challenge
export const SOROBAN_RPC_URL = "https://soroban-testnet.stellar.org:443";
export const NETWORK_PASSPHRASE = Networks.TESTNET;

// Replace with your actual deployed contract ID after running `soroban contract deploy`
// Leave empty until contract is deployed — the app will run in demo/wallet-only mode
export const CONTRACT_ID = "CDJO5MYDHXKEEA4ORVUNUICW4FGVNC3G3WDN7CSC3CVQLAFM2F4YAA7Y";

// Native XLM Soroban Token on Testnet
export const TOKEN_ID = "CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQVU2HHGCYSC";

// Helper to check if contract is ready
export const IS_CONTRACT_DEPLOYED = CONTRACT_ID.length === 56;
