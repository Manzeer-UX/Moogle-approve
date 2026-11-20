import type { CSSProperties } from "react";

export function TopSection() {
  return (
    <section className="band ohero" id="top">
      <div className="in">
        {" "}
        <div>
          {" "}
          <div className="crumb">
            <a href="/">Home</a>
            <span>/</span>
            <span>Solutions</span>
            <span>/</span>
            <b>{"Web3 & Decentralized AI"}</b>
          </div>
          {" "}
          <div className="eyebrow" style={{ marginTop: "22px" }}>{"BLOCKCHAIN, WEB3 & DECENTRALIZED AI"}</div>
          {" "}
          <h1 style={{ marginTop: "12px" }}>
            {"Blockchain & Web3 Development Services: "}
            <span className="grad">From Business Case to Audited, Production-Scale Networks</span>
          </h1>
          {" "}
          <p className="lede">
            We help enterprises and Web3 builders find where decentralization creates real value, design the right chain and token architecture, engineer audited smart contracts and dApps, and run them securely at scale, with one partner accountable from Discover to Scale.
          </p>
          {" "}
          <p className="hero-tag">Others ship smart contracts. We build trust that scales.</p>
          {" "}
          <div className="ctas">
            <a className="btn" href="#talk">Book a Web3 Opportunity Assessment →</a>
            <a className="btn light" href="#s4">Find your starting point ↓</a>
          </div>
          {" "}
          <div className="trust">
            <span>client logos</span>
            <span><span className="ph">[XX+]</span>{" blockchain solutions delivered"}</span>
            <span>
              <span className="ph">[XX]</span>
              {" chains in production (e.g. Ethereum, Polygon, Arbitrum, Base, BNB Chain, Solana)"}
            </span>
            <span>{"Secured by "}<span className="ph">[governance framework name]</span></span>
          </div>
          {" "}
        </div>
        {" "}
        <div className="con" aria-label="Partner network · [name] example">
          {" "}
          <div className="con-c"><i /><i /><i /><span>network.yourcompany.com</span><em>Live</em></div>
          {" "}
          <div className="con-b">
            <div className="con-h">
              <b>{"Partner network · "}<span className="ph">[name]</span></b>
              <span className="pill p-ok">All nodes healthy</span>
            </div>
            {" "}
            <div className="rows">
              <div className="row ok"><i>✓</i>Nodes online<em>[x]/[x]</em></div>
              <div className="row ok"><i>✓</i>Smart contracts audited<em>v[2.1]</em></div>
              <div className="row ok"><i>✓</i>Transactions today<em>[x]k</em></div>
              <div className="row ok"><i>✓</i>Settlement time<em>[x]s</em></div>
            </div>
            <div className="kp">
              <div><span>Partners</span><b>[x]</b></div>
              <div><span>Avg settlement</span><b>[x]s</b></div>
              <div><span>Disputes</span><b>▼[x]%</b></div>
            </div>
          </div>
          {" "}
        </div>
        {" "}
      </div>
    </section>
  );
}

export function S2Section() {
  return (
    <section className="band " id="s2">
      <div className="in">
        <div className="eyebrow">What are blockchain and Web3 solutions?</div>
        <h2>What Are Blockchain and Web3 Solutions?</h2>
        <p className="def">
          Blockchain and Web3 solutions are applications built on shared, tamper-evident ledgers, where smart contracts enforce business rules and users or partners hold their own assets and data. They replace trust in a single intermediary with code that every party can verify.
        </p>
        <p className="def">
          Decentralized AI applies the same idea to artificial intelligence: models, compute, data and AI agents that run across open networks, with on-chain records of who contributed what, how outputs were produced and who gets paid.
        </p>
        <div className="cmp-w">
          <div className="cmp" style={{ "--c": "3" } as CSSProperties}>
            <div className="cth" />
            <div className="cth">Traditional systems</div>
            <div className="cth hl">Blockchain and Web3 solutions</div>
            <div className="ctd k">Trust</div>
            <div className="ctd">One party owns and controls the database</div>
            <div className="ctd hl">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Shared ledger every party can verify
            </div>
            <div className="ctd k">Assets</div>
            <div className="ctd">Recorded as entries, settled in days</div>
            <div className="ctd hl">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Tokenized, transferable and settled in minutes
            </div>
            <div className="ctd k">Rules</div>
            <div className="ctd">Enforced by people and contracts on paper</div>
            <div className="ctd hl">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Enforced automatically by audited smart contracts
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function S3Section() {
  return (
    <section className="band " id="s3">
      <div className="in">
        <div className="eyebrow">Why Web3 programs stall</div>
        <h2>Why Most Blockchain Projects Never Reach Real Adoption</h2>
        <p className="lede">
          Most organizations don't lack blockchain ideas. They lack a way to turn them into secure, used and valuable networks.
        </p>
        <div className="fixes" style={{ "--c": "4" } as CSSProperties}>
          <div className="fx">
            <div className="fx-p">
              <svg className="ico" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg>
              <b>Blockchain for its own sake</b>
            </div>
            <p className="fx-d">
              Projects start with "we need a token" or "we need a chain" instead of a problem that decentralization actually solves better.
            </p>
          </div>
          <div className="fx">
            <div className="fx-p">
              <svg className="ico" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg>
              <b>The wrong architecture, chosen too early</b>
            </div>
            <p className="fx-d">
              Chain, consensus, custody and token design are fixed before the use case is understood, and they are expensive to change once contracts are live.
            </p>
          </div>
          <div className="fx">
            <div className="fx-p">
              <svg className="ico" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg>
              <b>Security arrives too late</b>
            </div>
            <p className="fx-d">
              Audits are booked a week before launch, findings delay go-live, and immutable code leaves no room for a quick patch.
            </p>
          </div>
          <div className="fx">
            <div className="fx-p">
              <svg className="ico" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg>
              <b>Launch is treated as the finish line</b>
            </div>
            <p className="fx-d">
              No monitoring, no upgrade or key-management plan, no liquidity or community strategy, so the network stalls after day one.
            </p>
          </div>
        </div>
        <p className="close">
          Web3 succeeds when business design, engineering and security move together. That's what our framework is built to do.
        </p>
      </div>
    </section>
  );
}

export function S4Section() {
  return (
    <section className="band soft" id="s4">
      <div className="in">
        <div className="eyebrow">Start with the challenge</div>
        <h2>Don't Start With Blockchain. Start With the Challenge.</h2>
        <p className="lede">Choose the challenge that sounds most like your business.</p>
        <div className="sels">
          <a className="sel" href="#how">
            <span className="sq">“We think blockchain could help, but is it the right fit?”</span>
            <span className="sd">{"Web3 Strategy & Consulting"}</span>
            <span className="sa">→</span>
          </a>
          <div className="sel">
            <span className="sq">“We need secure smart contracts we can trust in production.”</span>
            <span className="sd">{"Smart Contract Development & Audit"}</span>
            <span className="sa" />
          </div>
          <div className="sel">
            <span className="sq">“We want to tokenize real-world assets or launch a token.”</span>
            <span className="sd">{"Asset Tokenization & Token Engineering"}</span>
            <span className="sa" />
          </div>
          <div className="sel">
            <span className="sq">“We're building a DeFi protocol, exchange or trading product.”</span>
            <span className="sd">{"DeFi & Exchange Development"}</span>
            <span className="sa" />
          </div>
          <div className="sel">
            <span className="sq">“Our users find wallets and gas fees too hard.”</span>
            <span className="sd">{"Wallets & Account Abstraction"}</span>
            <span className="sa" />
          </div>
          <a className="sel" href="#how">
            <span className="sq">“We want AI that's verifiable, or AI agents that can transact on-chain.”</span>
            <span className="sd">Decentralized AI</span>
            <span className="sa">→</span>
          </a>
          <div className="sel">
            <span className="sq">“Our partners don't trust each other's data.”</span>
            <span className="sd">{"Enterprise Blockchain & Traceability"}</span>
            <span className="sa" />
          </div>
          <div className="sel">
            <span className="sq">“Our chain or dApp can't handle the load or the cost.”</span>
            <span className="sd">{"Scaling, Layer 2 & Interoperability"}</span>
            <span className="sa" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function HowSection() {
  return (
    <section className="band " id="how">
      <div className="in">
        <div className="eyebrow">The framework: Discover → Scale</div>
        <h2>The MoogleLabs Enterprise Lifecycle for Web3: Seven Stages From Idea to Network</h2>
        <p className="lede">
          Every engagement follows the same seven stages. Each one ends with a clear deliverable and a decision, so you commit to a chain, a token or a launch based on evidence, never on hype. Security and governance run through all seven.
        </p>
        <div className="lc">
          <div className="lc-tabs" role="tablist">
            <button className="lc-t on" data-i="0" role="tab" aria-selected="true"><span>01</span><b>Discover</b><small>Confirm where decentralization adds value</small></button>
            <button className="lc-t" data-i="1" role="tab" aria-selected="false"><span>02</span><b>Strategize</b><small>Clear Web3 roadmap</small></button>
            <button className="lc-t" data-i="2" role="tab" aria-selected="false"><span>03</span><b>Architect</b><small>Implementation blueprint</small></button>
            <button className="lc-t" data-i="3" role="tab" aria-selected="false"><span>04</span><b>Build</b><small>Audited, production-grade solution</small></button>
            <button className="lc-t" data-i="4" role="tab" aria-selected="false"><span>05</span><b>Deploy</b><small>Secure mainnet launch</small></button>
            <button className="lc-t" data-i="5" role="tab" aria-selected="false"><span>06</span><b>Govern</b><small>Secure, compliant operation</small></button>
            <button className="lc-t" data-i="6" role="tab" aria-selected="false"><span>07</span><b>Scale</b><small>Sustainable network adoption</small></button>
          </div>
          <div className="lc-ps">
            <div className="lc-p on" data-i="0">
              <div className="lc-ph">
                <span className="lc-k">Stage 1 of 7</span>
                <h3>Discover: find where decentralization creates value</h3>
                <p>Business, process and ecosystem discovery</p>
              </div>
              {" "}
              <div className="lc-g">
                <div>
                  <small>Key activities</small>
                  <p>
                    stakeholder and partner interviews, process and trust-gap mapping, ecosystem and competitor scan, "does this need a blockchain?" assessment.
                  </p>
                </div>
                <div>
                  <small>You get</small>
                  <p>
                    a long list of use cases scored for value, feasibility, regulatory risk and fit for decentralization.
                  </p>
                </div>
                <div><small>Decision gate</small><p>agree the shortlist worth a business case.</p></div>
              </div>
            </div>
            <div className="lc-p" data-i="1">
              <div className="lc-ph">
                <span className="lc-k">Stage 2 of 7</span>
                <h3>Strategize: decide what to build first, and why</h3>
                <p>Use-case prioritization, token and business model</p>
              </div>
              {" "}
              <div className="lc-g">
                <div>
                  <small>Key activities</small>
                  <p>
                    business cases and ROI models, token utility and tokenomics design, regulatory and jurisdiction review, build-vs-integrate decisions, go-to-market and liquidity planning.
                  </p>
                </div>
                <div>
                  <small>You get</small>
                  <p>a Web3 roadmap with a 90-day plan, budget, token model (where relevant) and success metrics.</p>
                </div>
                <div><small>Decision gate</small><p>fund the first release.</p></div>
              </div>
            </div>
            <div className="lc-p" data-i="2">
              <div className="lc-ph">
                <span className="lc-k">Stage 3 of 7</span>
                <h3>Architect: design foundations that hold value safely</h3>
                <p>Chain, contract, token, custody and data architecture</p>
              </div>
              {" "}
              <div className="lc-g">
                <div>
                  <small>Key activities</small>
                  <p>
                    chain selection (public, Layer 2, appchain or permissioned), contract architecture and upgrade pattern, custody and key-management design, oracle and off-chain data design, threat modelling.
                  </p>
                </div>
                <div>
                  <small>You get</small>
                  <p>an approved target architecture, contract specification and threat model.</p>
                </div>
                <div><small>Decision gate</small><p>architecture and security sign-off.</p></div>
              </div>
            </div>
            <div className="lc-p" data-i="3">
              <div className="lc-ph">
                <span className="lc-k">Stage 4 of 7</span>
                <h3>Build: engineer audited, production-grade systems</h3>
                <p>Smart contract, dApp, wallet, backend and AI engineering</p>
              </div>
              {" "}
              <div className="lc-g">
                <div>
                  <small>Key activities</small>
                  <p>
                    smart contracts with full test suites and fuzzing, dApp front ends, indexers and backends, wallet and account-abstraction flows, AI agent and model integration, internal security review.
                  </p>
                </div>
                <div>
                  <small>You get</small>
                  <p>a feature-complete release candidate with test coverage reports and an internal audit.</p>
                </div>
                <div><small>Decision gate</small><p>ready for external audit.</p></div>
              </div>
            </div>
            <div className="lc-p" data-i="4">
              <div className="lc-ph">
                <span className="lc-k">Stage 5 of 7</span>
                <h3>Deploy: launch safely on mainnet</h3>
                <p>Testnet, audit remediation, mainnet launch, integrations</p>
              </div>
              {" "}
              <div className="lc-g">
                <div>
                  <small>Key activities</small>
                  <p>
                    public testnet, external audit and remediation, staged mainnet rollout with caps or allowlists, multisig and timelock setup, exchange, wallet and payment integrations.
                  </p>
                </div>
                <div>
                  <small>You get</small>
                  <p>a live, verified deployment with runbooks, monitoring and trained operators.</p>
                </div>
                <div><small>Decision gate</small><p>launch approval against security and success criteria.</p></div>
              </div>
            </div>
            <div className="lc-p" data-i="5">
              <div className="lc-ph">
                <span className="lc-k">Stage 6 of 7</span>
                <h3>Govern: stay secure, compliant and upgradeable</h3>
                <p>Monitoring, key management, upgrades, compliance</p>
              </div>
              {" "}
              <div className="lc-g">
                <div>
                  <small>Key activities</small>
                  <p>
                    real-time on-chain monitoring and alerting, incident response, key rotation, controlled upgrades, KYC/AML and reporting where required, DAO or admin governance support.
                  </p>
                </div>
                <div><small>You get</small><p>monthly security and performance report, audit-ready evidence pack.</p></div>
                <div><small>Decision gate</small><p>quarterly risk and value review.</p></div>
              </div>
            </div>
            <div className="lc-p" data-i="6">
              <div className="lc-ph">
                <span className="lc-k">Stage 7 of 7</span>
                <h3>Scale: grow the network</h3>
                <p>Layer 2s, cross-chain, performance and managed services</p>
              </div>
              {" "}
              <div className="lc-g">
                <div>
                  <small>Key activities</small>
                  <p>
                    Layer 2 and cross-chain expansion, gas and performance optimization, new markets and asset classes, ecosystem and partner onboarding, reusable contract and SDK libraries.
                  </p>
                </div>
                <div>
                  <small>You get</small>
                  <p>a scalable platform and a growing product portfolio with tracked adoption and value.</p>
                </div>
                <div><small>Decision gate</small><p>next-release funding, based on measured results.</p></div>
              </div>
            </div>
          </div>
          <div className="lc-gov">
            <svg className="ico" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /></svg>
            Governance runs through all seven stages
          </div>
        </div>
        <p className="close">
          You can start at any stage. Most enterprises begin with Discover and Strategize; most Web3 founders bring us a spec or a contract to take through Build, audit and launch.
        </p>
      </div>
    </section>
  );
}

export function S6Section() {
  return (
    <section className="band " id="s6">
      <div className="in">
        <div className="eyebrow">What we build</div>
        <h2>Blockchain and Web3 Solutions We Design, Build and Run</h2>
        <div className="caps" style={{ "--cols": "3" } as CSSProperties}>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg></span>
            <b>Smart contracts and audits</b>
            <p>Solidity, Rust and Move contracts with full test suites, fuzzing and independent audit support.</p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M7 18a5 5 0 1 1 .9-9.9A6 6 0 0 1 19 10a4 4 0 0 1-1 8z" /></svg>
            </span>
            <b>DeFi protocols and trading platforms</b>
            <p>
              DEXs, lending, staking, vaults, perpetuals and centralized or hybrid exchanges, built for security under real market conditions.
            </p>
          </div>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M15 7a4 4 0 1 1-3.5 6L4 20M7 17l2 2" /></svg></span>
            <b>Asset tokenization and token engineering</b>
            <p>
              Real-world assets, securities, loyalty points and utility tokens, with compliant transfer rules and sound token economics.
            </p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" /></svg>
            </span>
            <b>Wallets and onboarding</b>
            <p>
              Non-custodial and MPC wallets, smart accounts, gasless transactions and social login, so users never see a seed phrase unless they want one.
            </p>
          </div>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5" /></svg></span>
            <b>dApps, NFTs and digital ownership</b>
            <p>Marketplaces, memberships, credentials and on-chain games with Web2-grade user experience.</p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24">
                <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
              </svg>
            </span>
            <b>Enterprise blockchain and traceability</b>
            <p>
              Permissioned networks for supply chain, provenance, document notarization and multi-party data sharing.
            </p>
          </div>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5" /></svg></span>
            <b>Decentralized AI</b>
            <p>Verifiable AI, on-chain AI agents and decentralized compute and data networks.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function S7Section() {
  return (
    <section className="band soft" id="s7">
      <div className="in">
        <div className="eyebrow">Decentralized AI: where AI meets blockchain</div>
        <h2>Decentralized AI: AI You Can Verify, Own and Pay For</h2>
        <p className="lede">
          Centralized AI asks you to trust a black box: whose data trained it, which model answered, and who got paid. Decentralized AI uses blockchain to make those answers verifiable, and gives AI agents the ability to hold assets and act on-chain within rules you set.
        </p>
        <div className="caps" style={{ "--cols": "3" } as CSSProperties}>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 8V4M8 4h8M5 8h14v11H5zM9 13h.01M15 13h.01M9 17h6" /></svg>
            </span>
            <b>On-chain AI agents</b>
            <p>
              Agents with their own smart-contract wallets that trade, rebalance, pay for services and run DeFi strategies, bounded by spending limits, allowlists and human approvals.
            </p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3v18M17 7H9.5a3 3 0 0 0 0 6h5a3 3 0 0 1 0 6H6" /></svg>
            </span>
            <b>Verifiable AI</b>
            <p>
              Proof of which model produced an output, using signed inference, trusted execution environments or zero-knowledge proofs (zkML), so results can be trusted in regulated or high-value settings.
            </p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6" /></svg>
            </span>
            <b>Decentralized compute and model networks</b>
            <p>
              Training and inference on decentralized GPU networks, and subnet and miner/validator development for incentive networks such as Bittensor.
            </p>
          </div>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5" /></svg></span>
            <b>Data provenance and data marketplaces</b>
            <p>
              On-chain records of where training data came from, who consented and who should be paid, with token-gated access to datasets and models.
            </p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24">
                <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
              </svg>
            </span>
            <b>AI for Web3</b>
            <p>
              AI copilots for traders and DAO members, smart contract analysis, fraud and wallet-risk scoring, and on-chain analytics.
            </p>
          </div>
        </div>
        <p className="close">
          AI with an audit trail built in, and blockchain products made smarter by AI, from one team that builds both.
          <a className="go" href="/enterprise-ai-solutions">Enterprise AI Solutions →</a>
          <a className="go" href="/agentic-ai">Agentic AI →</a>
        </p>
      </div>
    </section>
  );
}

export function S8Section() {
  return (
    <section className="band " id="s8">
      <div className="in">
        <div className="split">
          <div>
            <div className="eyebrow">Security and governance built in</div>
            <h2>Security Built Into Every Stage, Not Bolted On at Launch</h2>
            <p className="lede">
              {"Smart contracts hold real value and can't simply be patched after launch. So we design for security from Discover, and our "}
              <span className="ph">[governance framework name]</span>
              {" applies threat modelling, testing and evidence across the whole lifecycle."}
            </p>
          </div>
          <div>
            <ul className="chk">
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>In Discover and Strategize.</b>
                  {" regulatory and jurisdiction review, risk-scored use cases, token designs checked for economic attack paths."}
                </span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>In Architect and Build.</b>
                  {" threat models, battle-tested libraries, upgrade and access-control patterns, unit, fuzz and invariant testing, internal audit before external audit."}
                </span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>In Deploy and Govern.</b>
                  {" independent audits, multisig and timelock controls, staged launches with caps, real-time monitoring, incident playbooks and controlled upgrades."}
                </span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>In Scale.</b>
                  {" one security model and reusable audited components across every new contract, chain and product."}
                </span>
              </li>
            </ul>
            <div className="badges">
              <small>Standards and practices badges</small>
              <span>OWASP Smart Contract Top 10</span>
              <span>SWC / CWE-mapped findings</span>
              <span>ERC-3643 for permissioned tokens</span>
              <span>MiCA and FATF Travel Rule readiness</span>
              <span>SOC 2 and ISO 27001 for off-chain systems</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function S9Section() {
  return (
    <section className="band " id="s9">
      <div className="in">
        <div className="eyebrow">Public, Layer 2 or permissioned?</div>
        <h2>Public Chain, Layer 2 or Permissioned? We Help You Choose</h2>
        <div className="cmp-w">
          <div className="cmp" style={{ "--c": "4" } as CSSProperties}>
            <div className="cth" />
            <div className="cth">Public Layer 1 (e.g. Ethereum, Solana)</div>
            <div className="cth">Layer 2 or appchain (e.g. Arbitrum, Base, Polygon)</div>
            <div className="cth">Permissioned (e.g. Hyperledger Fabric, private EVM)</div>
            <div className="ctd k">Best for</div>
            <div className="ctd">Open DeFi, high-value assets, maximum neutrality</div>
            <div className="ctd">Consumer dApps, high-volume trading, gaming</div>
            <div className="ctd">Multi-party enterprise data, regulated consortia</div>
            <div className="ctd k">Transaction cost</div>
            <div className="ctd">Higher, varies with demand</div>
            <div className="ctd">Low</div>
            <div className="ctd">Very low, you run the nodes</div>
            <div className="ctd k">Speed</div>
            <div className="ctd">Seconds to minutes to finality</div>
            <div className="ctd">Fast, with L1 settlement</div>
            <div className="ctd">Fast, set by the consortium</div>
            <div className="ctd k">Who can join</div>
            <div className="ctd">Anyone</div>
            <div className="ctd">Anyone (or allowlisted on appchains)</div>
            <div className="ctd">Only approved members</div>
            <div className="ctd k">Data privacy</div>
            <div className="ctd">Public by default</div>
            <div className="ctd">Public by default</div>
            <div className="ctd">Private to members</div>
            <div className="ctd k">Liquidity and ecosystem</div>
            <div className="ctd">Deepest</div>
            <div className="ctd">Large and growing</div>
            <div className="ctd">None by default</div>
          </div>
        </div>
        <p className="close">
          Many products use more than one: a permissioned network for private data that anchors proofs to a public chain, or an L2 app that settles on Ethereum. Our Architect stage decides the right fit for each use case, with no bias toward any chain.
        </p>
      </div>
    </section>
  );
}

export function S10Section() {
  return (
    <section className="band soft" id="s10">
      <div className="in">
        <div className="eyebrow">Blockchain and Web3 by industry</div>
        <h2>Blockchain and Web3 Solutions by Industry</h2>
        <div className="inds">
          <div className="ind">
            <b>Fintech and banking</b>
            <p>
              {"Tokenized deposits and funds, stablecoin payments and settlement, on-chain KYC credentials. "}
              <span className="ph">[Outcome]</span>
            </p>
          </div>
          <div className="ind">
            <b>Capital markets and real estate</b>
            <p>
              {"Fractional ownership of property, private credit and funds, with automated distributions and compliant transfers. "}
              <span className="ph">[Outcome]</span>
            </p>
          </div>
          <div className="ind">
            <b>Supply chain and logistics</b>
            <p>
              {"End-to-end traceability, digital product passports and automated partner payments. "}
              <span className="ph">[Outcome]</span>
            </p>
          </div>
          <div className="ind">
            <b>Healthcare and life sciences</b>
            <p>
              {"Consent and data-sharing records, drug supply-chain provenance, research-data marketplaces. "}
              <span className="ph">[Outcome]</span>
            </p>
          </div>
          <div className="ind">
            <b>Education and credentials</b>
            <p>
              {"Verifiable certificates and learn-to-earn platforms. "}
              <span className="ph">[Outcome, e.g. from the Knowledger case study]</span>
            </p>
          </div>
          <div className="ind">
            <b>Gaming, media and loyalty</b>
            <p>
              {"Player-owned assets, creator subscriptions, and tokenized loyalty programs. "}
              <span className="ph">[Outcome]</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function S11Section() {
  return (
    <section className="band offer-s" id="s11">
      <div className="in">
        <div className="offer">
          <div className="of-l">
            <div className="eyebrow">Where to start</div>
            <h2>Start With a Web3 Opportunity Assessment</h2>
            <p className="lede">
              {"In "}
              <span className="ph">[2–4]</span>
              {" weeks, we find where blockchain will create real value in your business, or tell you honestly where it won't, and build the plan to deliver it. You keep the outputs, whether or not you continue with us."}
            </p>
            {" "}
            <a className="btn" href="#talk">Book a Web3 Opportunity Assessment →</a>
            <div className="ofs2">
              {"Architecture & Security Review. We review your contracts, design or tokenomics and return a prioritized findings report in "}
              <span className="ph">[1–2]</span>
              {" weeks."}
            </div>
          </div>
          {" "}
          <div className="of-r">
            <div className="ofk">What you get</div>
            <ul className="ofl">
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>Use-case map.</b>
                  {" Candidate use cases scored for value, feasibility, regulatory risk and need for decentralization."}
                </span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span><b>Top business cases.</b>{" ROI model, success metrics and baseline for each priority use case."}</span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>Token and business model.</b>
                  {" Token utility, supply and incentive design, or a clear recommendation not to issue a token."}
                </span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>Architecture direction.</b>
                  {" Chain, custody, contract and integration recommendations, with a first threat model."}
                </span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>Roadmap.</b>
                  {" A 90-day plan and a 12-month view, with budget, team, audit plan and decision gates."}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function S12Section() {
  return (
    <section className="band dark" id="s12">
      <div className="in">
        <div className="eyebrow">Why MoogleLabs</div>
        <h2>Others Ship Smart Contracts. We Build Trust That Scales.</h2>
        <p className="lede">
          We're not selling Solidity developers or one-off token launches. We sell the ability to turn a business challenge into a secure, working network that people use, and we stay accountable for it from Discover to Scale.
        </p>
        <div className="why">
          <div className="wy">
            <span>01</span>
            <div>
              <b>Business problem first, blockchain second</b>
              <p>We start from the outcome you need and will tell you when a database is the better answer.</p>
            </div>
          </div>
          <div className="wy">
            <span>02</span>
            <div>
              <b>Security as a discipline, not a checkbox</b>
              <p>
                Threat modelling, testing and audit readiness are part of every sprint, because on-chain mistakes are permanent.
              </p>
            </div>
          </div>
          <div className="wy">
            <span>03</span>
            <div>
              <b>Multichain by design</b>
              <p>
                Production experience across EVM chains, Layer 2s and non-EVM ecosystems, so the chain fits the use case, not our habits.
              </p>
            </div>
          </div>
          <div className="wy">
            <span>04</span>
            <div>
              <b>AI and blockchain under one roof</b>
              <p>
                The same company that builds enterprise AI builds your contracts, so decentralized AI and AI-powered Web3 products come from one integrated team.
              </p>
            </div>
          </div>
          <div className="wy">
            <span>05</span>
            <div>
              <b>Enterprise-grade by design</b>
              <p>
                Monitoring, key management, upgradeability, compliance and integration with your existing systems are designed in from day one.
              </p>
            </div>
          </div>
          <div className="wy">
            <span>06</span>
            <div>
              <b>From one launch to a lasting ecosystem</b>
              <p>
                After the first release, we help you add chains, assets, partners and products on reusable, audited components.
              </p>
            </div>
          </div>
          <div className="wy">
            <span>07</span>
            <div>
              <b>Show as a row of named tiles with a one-line description each</b>
              <p>
                The team must supply the names, descriptions and lifecycle stages; reuse AI accelerators only where they genuinely apply to Web3.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ResultsSection() {
  return (
    <section className="band " id="results">
      <div className="in">
        <div className="eyebrow">Client results</div>
        <h2>Networks in production</h2>
        <div className="rcs">
          <div className="rc">
            <span className="rc-s">Sample · replace</span>
            <span className="rc-i"><span className="ph">[Industry]</span>{" · "}<span className="ph">[use case]</span></span>
            <b><span className="ph">{"[Headline result, e.g. "}<span className="ph">[x]</span>% faster]</span></b>
            <p><span className="ph">[What we built]</span></p>
            <div className="rc-m"><div><b>[x]%</b><small>[metric]</small></div><div><b>[x]</b><small>[metric]</small></div></div>
            <span className="go">Read the case study →</span>
          </div>
          <div className="rc">
            <span className="rc-s">Sample · replace</span>
            <span className="rc-i"><span className="ph">[Industry]</span>{" · "}<span className="ph">[use case]</span></span>
            <b><span className="ph">{"[Headline result, e.g. "}<span className="ph">[x]</span>% faster]</span></b>
            <p><span className="ph">[What we built]</span></p>
            <div className="rc-m"><div><b>[x]%</b><small>[metric]</small></div><div><b>[x]</b><small>[metric]</small></div></div>
            <span className="go">Read the case study →</span>
          </div>
          <div className="rc">
            <span className="rc-s">Sample · replace</span>
            <span className="rc-i"><span className="ph">[Industry]</span>{" · "}<span className="ph">[use case]</span></span>
            <b><span className="ph">{"[Headline result, e.g. "}<span className="ph">[x]</span>% faster]</span></b>
            <p><span className="ph">[What we built]</span></p>
            <div className="rc-m"><div><b>[x]%</b><small>[metric]</small></div><div><b>[x]</b><small>[metric]</small></div></div>
            <span className="go">Read the case study →</span>
          </div>
        </div>
        <p className="fnote">Placeholder cards. Replace with approved client case studies.</p>
      </div>
    </section>
  );
}

export function EngageSection() {
  return (
    <section className="band soft" id="engage">
      <div className="in">
        <div className="eyebrow">Engagement models</div>
        <h2>Ways to work with us</h2>
        <div className="ens" style={{ "--c": "5" } as CSSProperties}>
          <div className="en on">
            <span className="en-h">{"Fixed scope, "}<span className="ph">[2–4]</span>{" weeks"}</span>
            <b>Web3 Opportunity Assessment</b>
            <p>Deciding whether and where blockchain fits</p>
          </div>
          <div className="en">
            <span className="en-h">{"Fixed scope, "}<span className="ph">[1–2]</span>{" weeks"}</span>
            <b>{"Architecture & Security Review"}</b>
            <p>Builders with a spec, contracts or token model</p>
          </div>
          <div className="en">
            <span className="en-h">Fixed outcome, milestone billing</span>
            <b>Product delivery</b>
            <p>Taking a prioritized use case from Architect to mainnet</p>
          </div>
          <div className="en">
            <span className="en-h">Monthly team, quarterly roadmap</span>
            <b>Dedicated Web3 team</b>
            <p>Ongoing protocol or platform development</p>
          </div>
          <div className="en">
            <span className="en-h">Monthly retainer with SLAs</span>
            <b>Managed Web3 operations</b>
            <p>Monitoring, upgrades, security and scaling of live networks</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function QuestionsSection() {
  return (
    <section className="band " id="questions">
      <div className="in">
        <div className="eyebrow">Questions buyers ask</div>
        <h2>Blockchain and Web3 Development: what buyers ask us</h2>
        <div className="qs">
          <div className="qcol">
            <details className="q" open>
              <summary>What are blockchain development services?</summary>
              <p>
                Blockchain development services cover the design, build, audit and operation of applications on distributed ledgers: smart contracts, dApps, wallets, tokens and enterprise networks. A full-service partner also handles strategy, chain selection, security, integration with existing systems and ongoing monitoring, so the solution is safe and useful in production, not just deployed.
              </p>
            </details>
            <details className="q">
              <summary>Does our business actually need a blockchain?</summary>
              <p>
                Only if several parties need to share data or assets without trusting one central operator, or if users must truly own what they hold. If one organization controls everything, a conventional database is usually cheaper and faster. Our Discover stage tests this honestly before any build.
              </p>
            </details>
            <details className="q">
              <summary>What is decentralized AI?</summary>
              <p>
                Decentralized AI runs models, compute, data or AI agents across open networks instead of one company's servers, using blockchain to record provenance, verify outputs and pay contributors. It includes on-chain AI agents that hold wallets, verifiable inference and decentralized GPU and model networks.
              </p>
            </details>
            <details className="q">
              <summary>Which blockchain should we build on?</summary>
              <p>
                It depends on who needs access, how much each transaction is worth, cost and speed needs, and regulation. Public chains suit open, high-value assets; Layer 2s suit high-volume consumer apps; permissioned networks suit private multi-party data. We compare options in the Architect stage with no bias toward any chain.
              </p>
            </details>
            <details className="q">
              <summary>How do you keep smart contracts secure?</summary>
              <p>
                Security runs through every stage: threat modelling, proven libraries, unit, fuzz and invariant testing, internal review, independent external audit, staged launches with caps, multisig and timelock controls, and real-time monitoring after launch. Upgrade and incident-response plans are agreed before mainnet, not after a problem.
              </p>
            </details>
          </div>
          <div className="qcol">
            <details className="q">
              <summary>How long does a blockchain project take?</summary>
              <p>
                {"A Web3 Opportunity Assessment takes "}
                <span className="ph">[2–4]</span>
                {" weeks. A focused product, such as a token with staking or an NFT marketplace, typically reaches mainnet in "}
                <span className="ph">[8–16]</span>
                {" weeks including audit. Complex DeFi protocols or enterprise networks take longer, depending on integrations and audit findings."}
              </p>
            </details>
            <details className="q">
              <summary>How much does blockchain development cost?</summary>
              <p>
                Cost depends on scope, number of contracts, chains, integrations and audit depth. External audits are a significant line item and should be budgeted from the start. The Opportunity Assessment gives you a costed roadmap before you commit to a build.
              </p>
            </details>
            <details className="q">
              <summary>What is asset tokenization?</summary>
              <p>
                Asset tokenization represents ownership of a real-world or financial asset, such as property, funds, credit or commodities, as tokens on a blockchain. Tokens can be fractional, transfer in minutes and carry built-in compliance rules, such as only allowing verified investors to hold them.
              </p>
            </details>
            <details className="q">
              <summary>Can blockchain integrate with our existing systems?</summary>
              <p>
                Yes. We connect smart contracts to ERP, CRM, payment and identity systems through APIs, indexers and oracles, and add fiat on-ramps where needed. Most users never interact with the chain directly; it works behind familiar interfaces.
              </p>
            </details>
            <details className="q">
              <summary>Do you support projects after launch?</summary>
              <p>
                Yes, through the Govern and Scale stages: on-chain monitoring and alerts, incident response, key management, controlled upgrades, compliance reporting, and expansion to new chains, Layer 2s and products. Managed Web3 operations are available on a monthly retainer with SLAs.
              </p>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BandSection() {
  return (
    <section className="band" style={{ paddingTop: "8px", paddingBottom: "40px" }}>
      <div className="in">
        <div className="eyebrow">Related solutions</div>
        <div className="rel">
          <a className="rl" href="/enterprise-ai-solutions">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M12 2l9 5v10l-9 5-9-5V7z" /></svg></span>
            <span><b>Enterprise Intelligence</b><small>End-to-end enterprise AI, idea to scale</small></span>
            <span className="a">→</span>
          </a>
          <a className="rl" href="/agentic-ai">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 8V4M8 4h8M5 8h14v11H5zM9 13h.01M15 13h.01M9 17h6" /></svg>
            </span>
            <span><b>Agentic Operations</b><small>AI agents that run real workflows</small></span>
            <span className="a">→</span>
          </a>
          <a className="rl" href="/ai-security-governance">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /></svg>
            </span>
            <span><b>{"AI Security & Governance"}</b><small>Secure, compliant, controllable AI</small></span>
            <span className="a">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export function TalkSection() {
  return (
    <section className="band" id="talk" style={{ paddingTop: "24px" }}>
      <div className="in cta">
        {" "}
        <div>
          <div className="eyebrow">Let's talk</div>
          <h2>Find where decentralization creates real value.</h2>
          <p className="lede">
            {"In "}
            <span className="ph">[2–4]</span>
            {" weeks we find where blockchain will create real value, or tell you honestly where it won't."}
          </p>
          {" "}
          <ul>
            <li>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Whether blockchain fits your case
            </li>
            <li>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Token and business model, or a clear no
            </li>
            <li>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Architecture, audit plan and roadmap
            </li>
          </ul>
        </div>
        {" "}
        <form id="f" noValidate>
          {" "}
          <div className="fl">
            <label htmlFor="idea">What would you like to build?</label>
            <textarea id="idea" placeholder="e.g. We reconcile shipments with three logistics partners every week by spreadsheet." />
          </div>
          {" "}
          <div className="two">
            <div className="fl"><label htmlFor="nm">Your name</label><input id="nm" placeholder="Full name" /></div>
            <div className="fl"><label htmlFor="em">Work email</label><input id="em" type="email" placeholder="name@company.com" /></div>
          </div>
          {" "}
          <div className="fl"><label htmlFor="co">Company</label><input id="co" placeholder="Company name" /></div>
          {" "}
          <div className="sub">
            <button className="btn" type="submit">Book a Web3 Opportunity Assessment →</button>
            <small>{"We reply within "}<span className="ph">[one business day]</span>. NDA available on request.</small>
          </div>
          {" "}
          <div className="done" id="done" hidden>Thanks. A specialist will reply within [one business day].</div>
          {" "}
        </form>
        {" "}
      </div>
    </section>
  );
}
