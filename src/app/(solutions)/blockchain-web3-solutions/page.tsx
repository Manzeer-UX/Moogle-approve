import { permanentRedirect } from "next/navigation";

/**
 * Old URL of the Web3 & Decentralized AI page, renamed to /blockchain-services.
 * Kept as a permanent redirect so existing links and search results still land on the page,
 * and so a server that still has the old page file gets this one in its place.
 */
export default function Page() {
  permanentRedirect("/blockchain-services");
}
