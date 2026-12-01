/** Sitemap → Services → Blockchain: one file per page, ported from mooglelabs.com. */
import type { ServicePageData } from "@/lib/service-types";
import blockchainServices from "./blockchain-services";
import web3DevelopmentServices from "./web3-development-services";
import cryptoWalletDevelopmentSolution from "./crypto-wallet-development-solution";
import dappDevelopmentServices from "./dapp-development-services";
import smartContractDevelopment from "./smart-contract-development";
import nftDevelopmentServices from "./nft-development-services";
import web3MigrationServices from "./web3-migration-services";
import daoDevelopmentServices from "./dao-development-services";
import defiDevelopmentServices from "./defi-development-services";
import depinDevelopmentServices from "./depin-development-services";

export const BLOCKCHAIN_PAGES: Record<string, ServicePageData> = Object.fromEntries(
  [blockchainServices, web3DevelopmentServices, cryptoWalletDevelopmentSolution, dappDevelopmentServices, smartContractDevelopment, nftDevelopmentServices, web3MigrationServices, daoDevelopmentServices, defiDevelopmentServices, depinDevelopmentServices].map((p) => [p.slug, p]),
);
