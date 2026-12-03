import type { Metadata } from "next";
import MarketingLayout from "@/components/MarketingLayout";
import SmartLink from "@/components/SmartLink";
import { FEATURED_PRODUCTS, PRODUCTS } from "@/content/site";
import styles from "./home.module.css";

export const metadata: Metadata = {
  title: { absolute: "BagelTech | Technology & Intelligence" },
  alternates: { canonical: "/" },
  description:
    "BagelTech develops intelligent systems, explores what comes next, and helps organizations put technology to work in the real world.",
  openGraph: {
    title: "BagelTech | Technology & Intelligence",
    description:
      "Technology built to make complex things more understandable, governable, and useful.",
    type: "website",
    url: "https://www.bageltech.net",
  },
};

const featured = FEATURED_PRODUCTS.map((id) => PRODUCTS.find((product) => product.id === id)).filter(
  (product): product is (typeof PRODUCTS)[number] => Boolean(product),
);

if (featured.length !== FEATURED_PRODUCTS.length) {
  throw new Error("FEATURED_PRODUCTS contains a product id that is not in the registry");
}

function ProductIcon({ id }: { id: string }) {
  switch (id) {
    case "j-box":
      return <span className={`${styles.cardIcon} ${styles.cardIconJ}`}>J</span>;
    case "eleanor":
      return (
        <span className={`${styles.cardIcon} ${styles.cardIconShield}`}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2L4 5v6c0 5 3.4 9.1 8 10 4.6-.9 8-5 8-10V5L12 2zm-1 14H8v-2h3V9h2v5h3v2h-3v1h-2v-1z" />
          </svg>
        </span>
      );
    case "truetraining":
      return (
        <span className={`${styles.cardIcon} ${styles.cardIconCap}`}>
          <svg width="26" height="22" viewBox="0 0 24 20" fill="currentColor" aria-hidden="true">
            <path d="M12 3L1 9l11 6 9-4.9V16h2V9L12 3zM5 11.2l7 3.8 7-3.8-7-3.8-7 3.8z" />
          </svg>
        </span>
      );
    case "truepresence":
      return (
        <span className={`${styles.cardIcon} ${styles.cardIconPrint}`}>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
          >
            <path d="M12 3a7 7 0 0 1 7 7v5M12 3a7 7 0 0 0-7 7v5M12 7a3 3 0 0 1 3 3v5M12 7a3 3 0 0 0-3 3v5" />
            <path d="M9 18c0-1 .7-1.5 1.5-1.5h3c.8 0 1.5.5 1.5 1.5v2H9z" />
          </svg>
        </span>
      );
    default:
      return <span className={styles.cardIcon}>BT</span>;
  }
}

export default function HomePage() {
  return (
    <MarketingLayout>
      <main className={styles.home}>
        {/* ——— HERO + DIAGRAM ——— */}
        <section className={styles.hero}>
          <div className={styles.wrap}>
            <div className={styles.heroGrid}>
              <div className={styles.heroCopy}>
                <h1 className={styles.heroTitle}>
                  Technology built to make complex things more understandable, governable, and <em>useful.</em>
                </h1>
                <hr className={styles.rule} />
                <p className={styles.lede}>
                  BagelTech develops intelligent systems, explores what comes next, and helps organizations put
                  technology to work in the real world.
                </p>
              </div>

              <figure className={styles.diagramWrap} aria-label="BagelTech and its three complementary workstreams">
                <div className={styles.diagramInner}>
                  <div className={styles.diagramParent}>
                    <span className={styles.diagramEyebrow}>The company</span>
                    <strong>BagelTech</strong>
                  </div>
                  <ul className={styles.diagramBranches}>
                    <li className={styles.diagramNode}>
                      <span className={styles.diagramEyebrow}>01 / Build</span>
                      <strong>Products</strong>
                      <span className={styles.diagramDetail}>Intelligent systems</span>
                    </li>
                    <li className={styles.diagramNode}>
                      <span className={styles.diagramEyebrow}>02 / Explore</span>
                      <strong>BDB Labs</strong>
                      <span className={styles.diagramDetail}>Research &amp; development</span>
                    </li>
                    <li className={styles.diagramNode}>
                      <span className={styles.diagramEyebrow}>03 / Deliver</span>
                      <strong>Bagelle Parris Vargas</strong>
                      <span className={styles.diagramDetail}>Advisory &amp; services</span>
                    </li>
                  </ul>
                  <figcaption className={styles.diagramCaption}>
                    Research creates new possibilities. Experience turns them into impact. Together, we build what
                    matters.
                  </figcaption>
                </div>
              </figure>
            </div>
          </div>
        </section>

        {/* ——— TRIPTYCH ——— */}
        <section className={styles.triptych} aria-label="Three pillars">
          <SmartLink href="/products" className={`${styles.panel} ${styles.panelNavy}`}>
            <p className={styles.kicker}><span className={styles.panelIndex} aria-hidden="true">01 / </span>Build</p>
            <h2 className={styles.panelTitle}>Products</h2>
            <div className={styles.panelRule} />
            <p className={styles.panelText}>
              Software solutions designed to solve real operational problems and improve how work gets done.
            </p>
            <span className={styles.panelCta}>EXPLORE PRODUCTS →</span>
          </SmartLink>

          <SmartLink href="/bdb-labs/research" className={`${styles.panel} ${styles.panelNavy}`}>
            <p className={styles.kicker}><span className={styles.panelIndex} aria-hidden="true">02 / </span>Explore</p>
            <h2 className={styles.panelTitle}>BDB Labs</h2>
            <div className={styles.panelRule} />
            <p className={styles.panelText}>
              Pushing the boundaries of intelligence, governance, reasoning, and trustworthy systems through
              research and development.
            </p>
            <span className={styles.panelCta}>EXPLORE RESEARCH →</span>
          </SmartLink>

          <SmartLink href="/bpv/advisory" className={`${styles.panel} ${styles.panelGarnet}`}>
            <p className={styles.kicker}><span className={styles.panelIndex} aria-hidden="true">03 / </span>Deliver</p>
            <h2 className={styles.panelTitle}>Bagelle Parris Vargas</h2>
            <div className={styles.panelRule} />
            <p className={styles.panelText}>
              Advisory and professional services that help organizations navigate complexity, adopt technology
              responsibly, and achieve results.
            </p>
            <span className={styles.panelCta}>EXPLORE SERVICES →</span>
          </SmartLink>
        </section>

        {/* ——— PRODUCTS + INSIGHTS ——— */}
        <section className={styles.productsStrip}>
          <div className={styles.wrap}>
            <div className={styles.stripGrid}>
              <div className={styles.sideHead}>
                <p className={styles.sideKicker}>OUR PRODUCTS</p>
                <h2 className={styles.sideTitle}>Systems that help teams work better every day.</h2>
                <SmartLink href="/products" className={styles.sideLink}>
                  VIEW ALL PRODUCTS →
                </SmartLink>
              </div>

              <div className={styles.cardsGrid}>
                {featured.map((product) => (
                  <SmartLink
                    key={product.id}
                    href={product.engagement.href}
                    className={styles.productCard}
                  >
                    <ProductIcon id={product.id} />
                    <h3 className={styles.cardTitle}>{product.name}</h3>
                    <p className={styles.cardDesc}>{product.summary}</p>
                    <span className={styles.cardCta}>LEARN MORE →</span>
                  </SmartLink>
                ))}
              </div>

              <div className={styles.insightsSide}>
                <p className={styles.sideKicker}>IDEAS &amp; INSIGHTS</p>
                <h2 className={styles.insightsTitle}>Thoughts on technology, society, and intelligence.</h2>
                <p className={styles.insightsDesc}>
                  Articles, essays, research notes, and perspectives from across BagelTech.
                </p>
                <SmartLink href="/insights" className={styles.sideLink}>
                  READ THE LATEST →
                </SmartLink>
              </div>
            </div>
          </div>
        </section>
      </main>
    </MarketingLayout>
  );
}
