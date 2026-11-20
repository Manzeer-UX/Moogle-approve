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
            <b>AI-Ready Data Foundation</b>
          </div>
          {" "}
          <div className="eyebrow" style={{ marginTop: "22px" }}>AI-READY DATA FOUNDATION</div>
          {" "}
          <h1 style={{ marginTop: "12px" }}>{"Data Engineering Services That Make "}<span className="grad">Your Data AI-Ready</span></h1>
          {" "}
          <p className="lede">
            AI is only as good as the data beneath it. We modernize your data platforms and pipelines, structured and unstructured, batch and real time, so every AI use case is faster to build, more accurate and safer to run.
          </p>
          {" "}
          <div className="ctas">
            <a className="btn" href="#talk">Get an AI Data Readiness Assessment →</a>
            <a className="btn light" href="#s6">See the architecture ↓</a>
          </div>
          {" "}
          <p className="micro">A focused review of your data estate against one priority AI use case.</p>
          {" "}
          <div className="trust">
            <span><span className="ph">[number]</span>{" data platforms delivered"}</span>
            <span><span className="ph">[Databricks / Snowflake / Microsoft / AWS / Google]</span></span>
          </div>
          {" "}
        </div>
        {" "}
        <div className="con" aria-label="Data readiness · [Claims use case] example">
          {" "}
          <div className="con-c"><i /><i /><i /><span>data.yourcompany.com</span><em>Live</em></div>
          {" "}
          <div className="con-b">
            <div className="con-h">
              <b>{"Data readiness · "}<span className="ph">[Claims use case]</span></b>
              <span className="pill p-ok">Ready for AI</span>
            </div>
            {" "}
            <div className="rows">
              <div className="row ok"><i>✓</i>Completeness [98.6]%<em>≥ [98]%</em></div>
              <div className="row ok"><i>✓</i>Freshness [11] min<em>≤ [15] min</em></div>
              <div className="row ok"><i>✓</i>Sensitive fields masked<em>[24]/[24]</em></div>
              <div className="row wn"><i>!</i>Retrieval hit rate [87]%<em>≥ [90]%</em></div>
            </div>
            <div className="kp">
              <div><span>Sources connected</span><b>[14]</b></div>
              <div><span>Documents indexed</span><b>[1.2]M</b></div>
              <div><span>Pipelines healthy</span><b>[99.4]%</b></div>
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
    <section className="band dark" id="s2">
      <div className="in">
        <div className="eyebrow">Why AI fails on data</div>
        <h2>Most AI Projects Don't Fail on the Model. They Fail on the Data.</h2>
        <div className="sts-g">
          <div>
            <p>
              Gartner predicts that through 2026, organizations will abandon 60% of AI projects unsupported by AI-ready data. It also found that 63% of organizations either don't have, or aren't sure they have, the right data management practices for AI. (Gartner, February 2025)
            </p>
            <p>
              Data that works for monthly dashboards often isn't fit for AI. AI needs fresher data, more context, unstructured content and much stricter controls on who can see what.
            </p>
          </div>
          <div className="sts">
            <div className="st">
              <b>60%</b>
              <span>of AI projects unsupported by AI-ready data will be abandoned through 2026</span>
              <small>Gartner, February 2025</small>
            </div>
            <div className="st">
              <b>63%</b>
              <span>of organizations don't have, or aren't sure they have, the right data practices for AI</span>
              <small>Gartner, February 2025</small>
            </div>
          </div>
        </div>
        <p className="keyl">Build the AI foundation, not just the AI application.</p>
      </div>
    </section>
  );
}

export function S3Section() {
  return (
    <section className="band soft" id="s3">
      <div className="in">
        <div className="eyebrow">What AI-ready data means</div>
        <h2>What Is AI-Ready Data?</h2>
        <p className="lede">
          AI-ready data is data that an AI system can find, trust, understand and use safely, at the speed and scale the use case needs. In practice, it has six qualities:
        </p>
        <div className="caps" style={{ "--cols": "3" } as CSSProperties}>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M9 7V3M15 7V3M7 7h10v4a5 5 0 0 1-10 0zM12 16v5" /></svg>
            </span>
            <b>Connected</b>
            <p>
              Siloed sources (ERP, CRM, SaaS apps, files) are integrated into one platform with consistent identifiers.
            </p>
          </div>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5" /></svg></span>
            <b>Trusted</b>
            <p>
              Quality is tested automatically, with data contracts, freshness checks and lineage back to the source.
            </p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24">
                <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
              </svg>
            </span>
            <b>Contextual</b>
            <p>
              Business definitions, metadata and relationships travel with the data, so AI understands what it means.
            </p>
          </div>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5" /></svg></span>
            <b>Unstructured-ready</b>
            <p>Documents, emails, PDFs, images and transcripts are parsed, chunked and embedded for retrieval.</p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6" /></svg>
            </span>
            <b>Timely</b>
            <p>
              Pipelines deliver data at the freshness the use case needs, from daily batches to real-time streams.
            </p>
          </div>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg></span>
            <b>Governed</b>
            <p>
              Access, privacy and retention rules are enforced in the platform, so AI only uses data it is allowed to.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function S4Section() {
  return (
    <section className="band soft" id="s4">
      <div className="in">
        <div className="eyebrow">Signs your data isn't AI-ready</div>
        <h2>Is Your Data Holding Your AI Back?</h2>
        <div className="sgs">
          <figure className="sg">
            <span className="qm">“</span>
            <blockquote>Our AI pilot worked on a clean sample but fails on real data.</blockquote>
          </figure>
          <figure className="sg">
            <span className="qm">“</span>
            <blockquote>Every new AI project rebuilds the same data plumbing.</blockquote>
          </figure>
          <figure className="sg">
            <span className="qm">“</span>
            <blockquote>Our most valuable knowledge is locked in PDFs, emails and SharePoint.</blockquote>
          </figure>
          <figure className="sg">
            <span className="qm">“</span>
            <blockquote>Nobody fully trusts the numbers, so nobody will trust the AI.</blockquote>
          </figure>
          <figure className="sg">
            <span className="qm">“</span>
            <blockquote>Pipelines break silently, and we find out from users.</blockquote>
          </figure>
          <figure className="sg">
            <span className="qm">“</span>
            <blockquote>Our warehouse is too slow and too expensive to serve AI workloads.</blockquote>
          </figure>
        </div>
        <div className="inl">
          <span>Sound familiar?</span>
          <a className="btn" href="#talk">Get an AI Data Readiness Assessment →</a>
        </div>
      </div>
    </section>
  );
}

export function S5Section() {
  return (
    <section className="band " id="s5">
      <div className="in">
        <div className="eyebrow">Data engineering services</div>
        <h2>Our Data Engineering Services</h2>
        <div className="caps" style={{ "--cols": "4" } as CSSProperties}>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5" /></svg></span>
            <b>Data strategy and AI readiness assessment</b>
            <p>
              We assess your data estate against your priority AI use cases and design the target platform. You get a clear, phased plan instead of a wish list.
            </p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M7 18a5 5 0 1 1 .9-9.9A6 6 0 0 1 19 10a4 4 0 0 1-1 8z" /></svg>
            </span>
            <b>Modern data platform and lakehouse</b>
            <p>
              We design and build cloud lakehouses and warehouses on Databricks, Snowflake, Microsoft Fabric or BigQuery. One platform serves analytics, ML and GenAI.
            </p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" /></svg>
            </span>
            <b>Data pipeline development (batch and real time)</b>
            <p>
              ELT pipelines, change data capture (CDC) and event streaming that keep data fresh and reliable. Pipelines are versioned, tested and monitored like software.
            </p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6" /></svg>
            </span>
            <b>Unstructured data and GenAI pipelines</b>
            <p>
              Parsing, OCR, classification, chunking and embedding of documents, emails, images and transcripts into vector stores. This is what makes RAG and copilots accurate on your content.
            </p>
          </div>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5" /></svg></span>
            <b>Data quality engineering and observability</b>
            <p>
              Automated tests, data contracts, freshness and volume checks, and alerts before bad data reaches a model or a dashboard.
            </p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M9 7V3M15 7V3M7 7h10v4a5 5 0 0 1-10 0zM12 16v5" /></svg>
            </span>
            <b>Data integration</b>
            <p>
              Connectors and APIs for ERP, CRM, SaaS apps, IoT and legacy systems, with consistent IDs and master data across sources.
            </p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" /></svg>
            </span>
            <b>Feature engineering and ML data preparation</b>
            <p>
              Feature stores, labelled datasets and training data pipelines that keep training and production data consistent.
            </p>
          </div>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M12 14l4-4M4 18a9 9 0 1 1 16 0" /></svg></span>
            <b>Data platform modernization and migration</b>
            <p>
              Move from legacy on-premise warehouses and Hadoop to modern cloud platforms, in phases, without disrupting reporting.
            </p>
          </div>
        </div>
        <p className="close">
          Need the knowledge layer on top? Our Enterprise Intelligence offering turns this foundation into one trusted, searchable knowledge layer for every AI use case.
          <a className="go" href="/enterprise-ai-solutions">Enterprise AI Solutions →</a>
        </p>
      </div>
    </section>
  );
}

export function S6Section() {
  return (
    <section className="band " id="s6">
      <div className="in">
        <div className="eyebrow">The AI-ready data architecture</div>
        <h2>The AI-Ready Data Architecture We Build</h2>
        <p className="lede">One platform that serves dashboards, machine learning and generative AI from the same trusted data.</p>
        <div className="arch">
          <div className="stack">
            <div className="ly">
              <span className="ly-n">01</span>
              <b>Sources</b>
              <p>Databases, ERP, CRM, SaaS apps, files, documents, events and IoT streams.</p>
            </div>
            <div className="ly">
              <span className="ly-n">02</span>
              <b>Ingest</b>
              <p>Batch ELT, change data capture and streaming, with schema checks at the door.</p>
            </div>
            <div className="ly hl">
              <span className="ly-n">03</span>
              <b>Lakehouse (raw → cleaned → curated)</b>
              <p>Data is refined in stages (often called bronze, silver and gold), with quality tests between each.</p>
            </div>
            <div className="ly">
              <span className="ly-n">04</span>
              <b>Unstructured processing</b>
              <p>Documents and media are parsed, enriched and embedded alongside structured data.</p>
            </div>
            <div className="ly">
              <span className="ly-n">05</span>
              <b>Serve</b>
              <p>
                BI and analytics, ML feature stores, vector and hybrid search for RAG, and governed APIs and MCP endpoints for AI agents.
              </p>
            </div>
          </div>
          <div className="rails">
            <div className="rail">
              <b>Quality, governance and observability</b>
              <p>Data contracts, lineage, access policies and pipeline monitoring.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PromiseSection() {
  return (
    <section className="band" id="promise" style={{ paddingBlock: "56px" }}>
      <div className="in">
        <div className="pms">
          <div className="pm">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4" /></svg></span>
            <b>Your data stays yours</b>
            <p>It stays in your environment and is never used to train public or third-party AI models.</p>
          </div>
          <div className="pm">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /></svg>
            </span>
            <b>Access follows people</b>
            <p>Role-based access and masking apply everywhere, including AI retrieval.</p>
          </div>
          <div className="pm">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" /></svg>
            </span>
            <b>Every field traceable</b>
            <p>Lineage from source to report, model or AI answer.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function S7Section() {
  return (
    <section className="band dark2" id="s7">
      <div className="in">
        <div className="eyebrow">AI data readiness gates</div>
        <h2>How We Prove Your Data Is AI-Ready</h2>
        <p className="lede">
          "AI-ready" shouldn't be a feeling. Every data product we deliver for AI passes six measurable gates, agreed with your team up front.
        </p>
        <div className="gates" style={{ "--gc": "3" } as CSSProperties}>
          <div className="gt">
            <div className="gt-h">
              <span className="gn">01</span>
              <span className="gp"><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>Pass</span>
            </div>
            <b>Completeness</b>
            <p>
              {"Required fields populated above the agreed level (e.g. "}
              <span className="ph">[≥ 98%]</span>
              ) for the use case.
            </p>
          </div>
          <div className="gt">
            <div className="gt-h">
              <span className="gn">02</span>
              <span className="gp"><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>Pass</span>
            </div>
            <b>Accuracy and consistency</b>
            <p>
              Automated tests against business rules and reference data pass on every run; duplicates and conflicting IDs are resolved.
            </p>
          </div>
          <div className="gt">
            <div className="gt-h">
              <span className="gn">03</span>
              <span className="gp"><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>Pass</span>
            </div>
            <b>Freshness</b>
            <p>
              {"Data arrives within the agreed window (e.g. under "}
              <span className="ph">[15]</span>
              {" minutes for operational AI, daily for planning models)."}
            </p>
          </div>
          <div className="gt">
            <div className="gt-h">
              <span className="gn">04</span>
              <span className="gp"><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>Pass</span>
            </div>
            <b>Lineage and documentation</b>
            <p>Every field traces back to its source, with business definitions in the catalog.</p>
          </div>
          <div className="gt">
            <div className="gt-h">
              <span className="gn">05</span>
              <span className="gp"><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>Pass</span>
            </div>
            <b>Access and privacy</b>
            <p>Sensitive fields are classified and masked; access follows user roles, including in AI retrieval.</p>
          </div>
          <div className="gt">
            <div className="gt-h">
              <span className="gn">06</span>
              <span className="gp"><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>Pass</span>
            </div>
            <b>Retrieval quality (for GenAI)</b>
            <p>
              {"Search over documents returns the right passages for a test set of real questions (e.g. "}
              <span className="ph">[≥ 90%]</span>
              {" hit rate in the top 5)."}
            </p>
          </div>
        </div>
        <p className="close">The same checks keep running in production, so you know the moment data quality drifts.</p>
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
            <div className="eyebrow">Modernization without the big bang</div>
            <h2>Modernize Your Data Platform One Use Case at a Time</h2>
            <p className="lede">
              You don't need a three-year migration before AI can start. We modernize the data your first AI use cases need, prove value, then expand.
            </p>
          </div>
          <div>
            <ul className="chk">
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>Start with the use case.</b>
                  {" Identify the data a priority AI use case depends on and move or connect only that first."}
                </span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>Run old and new side by side.</b>
                  {" Keep existing reports running while the modern platform takes over workload by workload, with reconciliation checks at each step."}
                </span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>Expand and retire.</b>
                  {" Each new use case extends the platform; legacy systems are retired when nothing depends on them."}
                </span>
              </li>
            </ul>
            <div className="badges">
              <small>Migration paths</small>
              <span>on-premise warehouses (Teradata, Oracle, SQL Server) to cloud</span>
              <span>Hadoop to lakehouse</span>
              <span>legacy ETL tools to modern ELT</span>
              <span>fragmented data marts into one platform.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function S9Section() {
  return (
    <section className="band soft" id="s9">
      <div className="in">
        <div className="eyebrow">Technology stack</div>
        <h2>Data Technologies We Work With</h2>
        <div className="tgs">
          <div className="tg">
            <b>Platforms</b>
            <div className="chips">
              <span className="">Databricks</span>
              <span className="">Snowflake</span>
              <span className="">Microsoft Fabric</span>
              <span className="">Google BigQuery</span>
              <span className="">Amazon Redshift</span>
            </div>
          </div>
          <div className="tg">
            <b>Ingestion and streaming</b>
            <div className="chips">
              <span className="">Fivetran</span>
              <span className="">Airbyte</span>
              <span className="">Debezium (CDC)</span>
              <span className="">Apache Kafka</span>
              <span className="">AWS Kinesis</span>
            </div>
          </div>
          <div className="tg">
            <b>Transformation and orchestration</b>
            <div className="chips">
              <span className="">dbt</span>
              <span className="">Apache Spark</span>
              <span className="">Apache Airflow</span>
              <span className="">Dagster</span>
            </div>
          </div>
          <div className="tg">
            <b>Table formats</b>
            <div className="chips"><span className="">Delta Lake</span><span className="">Apache Iceberg</span></div>
          </div>
          <div className="tg">
            <b>Unstructured and vector</b>
            <div className="chips">
              <span className="">Unstructured.io</span>
              <span className="">Azure AI Document Intelligence</span>
              <span className="">pgvector</span>
              <span className="">Pinecone</span>
              <span className="">Weaviate</span>
              <span className="">Elasticsearch</span>
            </div>
          </div>
          <div className="tg">
            <b>Quality and observability</b>
            <div className="chips">
              <span className="pr">PRISM AI</span>
              <span className="">Great Expectations</span>
              <span className="">Soda</span>
              <span className="">Monte Carlo</span>
            </div>
          </div>
          <div className="tg">
            <b>Catalog and lineage</b>
            <div className="chips">
              <span className="">Unity Catalog</span>
              <span className="">Microsoft Purview</span>
              <span className="">OpenLineage</span>
            </div>
          </div>
        </div>
        <p className="fnote">Shown as examples. We build on the platforms you already use.</p>
      </div>
    </section>
  );
}

export function S10Section() {
  return (
    <section className="band offer-s" id="s10">
      <div className="in">
        <div className="offer">
          <div className="of-l">
            <div className="eyebrow">Where to start</div>
            <h2>Start With an AI Data Readiness Assessment</h2>
            <p className="lede">
              {"In "}
              <span className="ph">[3–4]</span>
              {" weeks, we test your data against one priority AI use case and show you exactly what it will take to make it AI-ready."}
            </p>
            {" "}
            <a className="btn" href="#talk">Get an AI Data Readiness Assessment →</a>
          </div>
          {" "}
          <div className="of-r">
            <div className="ofk">What you get</div>
            <ul className="ofl">
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>Data readiness scorecard.</b>
                  {" Your data scored against the six readiness gates for the chosen use case."}
                </span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span><b>Source and pipeline map.</b>{" Where the data lives, how it moves today and where it breaks."}</span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>Unstructured content audit.</b>
                  {" Which documents and knowledge sources AI needs and how to process them."}
                </span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>Target architecture.</b>
                  {" The platform and pipeline design, using what you already have where possible."}
                </span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>Phased roadmap.</b>
                  {" What to build first, cost and timeline, and how it extends to the next use cases."}
                </span>
              </li>
            </ul>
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
        <div className="eyebrow">Delivery process</div>
        <h2>How We Build Your AI-Ready Data Foundation</h2>
        <div className="tline">
          <div className="tl">
            <div className="tl-n"><span>01</span></div>
            <div className="tl-b"><b>Assess</b><p>Profile data sources, pipelines and quality against the target AI use cases.</p></div>
            <div className="tl-d"><small>You get</small>Readiness scorecard and gap list</div>
          </div>
          <div className="tl">
            <div className="tl-n"><span>02</span></div>
            <div className="tl-b"><b>Architect</b><p>Design the platform, data model, pipelines, security and governance.</p></div>
            <div className="tl-d"><small>You get</small>Approved target architecture and roadmap</div>
          </div>
          <div className="tl">
            <div className="tl-n"><span>03</span></div>
            <div className="tl-b">
              <b>Build</b>
              <p>
                Engineer ingestion, transformation, unstructured processing and serving layers as tested, version-controlled code.
              </p>
            </div>
            <div className="tl-d"><small>You get</small>Production pipelines and data products</div>
          </div>
          <div className="tl">
            <div className="tl-n"><span>04</span></div>
            <div className="tl-b">
              <b>Validate</b>
              <p>Prove each data product passes the readiness gates; reconcile against legacy reports.</p>
            </div>
            <div className="tl-d"><small>You get</small>Data quality and readiness report</div>
          </div>
          <div className="tl">
            <div className="tl-n"><span>05</span></div>
            <div className="tl-b">
              <b>Operate and expand</b>
              <p>Monitor quality, freshness and cost; add sources and use cases on the same platform.</p>
            </div>
            <div className="tl-d"><small>You get</small>Monthly data health report and expansion plan</div>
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
        <h2>Why MoogleLabs for Data Engineering</h2>
        <div className="why">
          <div className="wy">
            <span>01</span>
            <div>
              <b>AI and data foundation together</b>
              <p>
                The team that builds your data platform also builds the AI on top, so the data is shaped for how AI will actually use it.
              </p>
            </div>
          </div>
          <div className="wy">
            <span>02</span>
            <div>
              <b>Built for GenAI, not just BI</b>
              <p>Unstructured processing, embeddings and real-time context are core skills, not add-ons.</p>
            </div>
          </div>
          <div className="wy">
            <span>03</span>
            <div>
              <b>Use-case-led, not big bang</b>
              <p>Value from the first use case in weeks, with a platform that grows from there.</p>
            </div>
          </div>
          <div className="wy">
            <span>04</span>
            <div>
              <b>Quality and governance by design</b>
              <p>Tests, contracts, lineage and access controls are in every pipeline from day one.</p>
            </div>
          </div>
          <div className="wy">
            <span>05</span>
            <div>
              <b>Platform-neutral</b>
              <p>We build on the platforms you have or recommend the right one, with no reseller bias.</p>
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
        <h2>Data foundations behind live AI</h2>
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
        <div className="ens" style={{ "--c": "4" } as CSSProperties}>
          <div className="en on">
            <span className="en-h">{"Fixed scope, "}<span className="ph">[3–4]</span>{" weeks"}</span>
            <b>AI Data Readiness Assessment</b>
            <p>Knowing what your data needs for AI</p>
          </div>
          <div className="en">
            <span className="en-h">Milestone-based delivery</span>
            <b>Data foundation build</b>
            <p>Building the platform and pipelines for priority use cases</p>
          </div>
          <div className="en">
            <span className="en-h">Phased, workload by workload</span>
            <b>Platform modernization</b>
            <p>Migrating from legacy warehouses or Hadoop</p>
          </div>
          <div className="en">
            <span className="en-h">Monthly retainer with SLAs</span>
            <b>Managed data operations</b>
            <p>Running and improving pipelines</p>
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
        <h2>Data Engineering Services: what buyers ask us</h2>
        <div className="qs">
          <div className="qcol">
            <details className="q" open>
              <summary>What are data engineering services?</summary>
              <p>
                Data engineering services design, build and run the systems that collect, clean, integrate and deliver an organization's data: data platforms, pipelines, quality checks and integrations. At MoogleLabs, the focus is making that data ready for AI as well as analytics, including unstructured content and real-time feeds.
              </p>
            </details>
            <details className="q">
              <summary>What is AI-ready data?</summary>
              <p>
                AI-ready data is data an AI system can find, trust, understand and use safely at the speed the use case needs. It is connected across sources, quality-tested, documented with business context, processed for unstructured content, fresh enough and governed by access and privacy rules.
              </p>
            </details>
            <details className="q">
              <summary>Why do AI projects need data engineering first?</summary>
              <p>
                AI models are only as reliable as the data they use. Pilots often run on clean samples; production exposes missing, stale, inconsistent and unstructured data. Gartner predicts that through 2026, organizations will abandon 60% of AI projects unsupported by AI-ready data. Engineering the foundation first prevents that.
              </p>
            </details>
            <details className="q">
              <summary>How do you prepare unstructured data for LLMs and RAG?</summary>
              <p>
                We parse documents, emails and images (including OCR), remove noise, split content into meaningful chunks, add metadata and permissions, and create embeddings stored in a vector or hybrid search index. We then test retrieval accuracy against real questions before any AI assistant uses it.
              </p>
            </details>
            <details className="q">
              <summary>What is the difference between a data lake, a data warehouse and a lakehouse?</summary>
              <p>
                A warehouse stores structured, modeled data for reporting. A data lake stores raw data of any type cheaply but is harder to govern. A lakehouse combines both: open storage for all data types with warehouse-grade reliability and governance, which suits analytics, ML and GenAI on one platform.
              </p>
            </details>
          </div>
          <div className="qcol">
            <details className="q">
              <summary>Do we need to migrate everything to the cloud before starting AI?</summary>
              <p>
                No. We modernize the data your first AI use cases need, keep existing reports running in parallel, and expand the platform use case by use case. Legacy systems are retired only when nothing depends on them.
              </p>
            </details>
            <details className="q">
              <summary>Which data platforms do you work with?</summary>
              <p>
                We work with Databricks, Snowflake, Microsoft Fabric, Google BigQuery and Amazon Redshift, plus open-source tools such as Spark, Kafka, dbt and Airflow. We build on your existing platform where it fits and recommend changes only when needed.
              </p>
            </details>
            <details className="q">
              <summary>How do you ensure data quality over time?</summary>
              <p>
                Quality checks are built into every pipeline as automated tests and data contracts. We monitor freshness, volume, schema changes and anomalies continuously, alert the owning team before bad data reaches users or models, and report data health monthly.
              </p>
            </details>
            <details className="q">
              <summary>How long does it take to build an AI-ready data foundation?</summary>
              <p>
                {"An AI Data Readiness Assessment takes "}
                <span className="ph">[3–4]</span>
                {" weeks. The foundation for a first priority use case typically takes "}
                <span className="ph">[8–16]</span>
                {" weeks, depending on the number of sources and the state of existing data. Later use cases are faster because they reuse the platform."}
              </p>
            </details>
            <details className="q">
              <summary>How is this different from data governance?</summary>
              <p>
                {"Data engineering builds and runs the platform and pipelines; data governance sets the policies for ownership, access, privacy and quality. We engineer governance controls into every pipeline, and our AI Security & Governance practice defines the policies and oversight that sit on top."}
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
          <a className="rl" href="/ai-security-governance">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /></svg>
            </span>
            <span><b>{"AI Security & Governance"}</b><small>Secure, compliant, controllable AI</small></span>
            <span className="a">→</span>
          </a>
          <a className="rl" href="/ai-cloud-engineering">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M7 18a5 5 0 1 1 .9-9.9A6 6 0 0 1 19 10a4 4 0 0 1-1 8z" /></svg>
            </span>
            <span><b>{"AI Cloud & Reliability"}</b><small>Cloud, DevOps and MLOps for AI</small></span>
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
          <h2>Make your data ready for AI.</h2>
          <p className="lede">A focused review of your data estate against one priority AI use case.</p>
          {" "}
          <ul>
            <li>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              A readiness score for your priority use case
            </li>
            <li>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Where your data breaks today
            </li>
            <li>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              A phased plan using what you already have
            </li>
          </ul>
        </div>
        {" "}
        <form id="f" noValidate>
          {" "}
          <div className="fl">
            <label htmlFor="idea">Which AI use case needs your data?</label>
            <textarea id="idea" placeholder="e.g. A claims assistant that needs policy PDFs, emails and our claims database." />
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
            <button className="btn" type="submit">Get an AI Data Readiness Assessment →</button>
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
