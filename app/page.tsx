import Image from 'next/image'
import styles from './page.module.css'

export default function Home() {
  return (
    <main className={styles.main}>
      {/* Hero Section - Above the fold, optimized for LCP */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <Image
          src="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=2070&auto=format&fit=crop"
          alt="Sports betting background"
          fill
          priority
          quality={85}
          sizes="100vw"
          style={{ objectFit: 'cover', objectPosition: 'center' }}
        />

        <div className={`container ${styles.heroContent}`}>
          <h1 className={styles.heroTitle}>
            <span className={styles.goldText}>Gamting Sports</span>
            <span className={styles.subtitle}>Where Winners Play</span>
          </h1>

          <p className={styles.heroDescription}>
            Experience premium sports betting, live casino games, and exchange betting with industry-leading odds, instant payouts, and 24/7 professional support.
          </p>

          <div className={styles.heroCta}>
            <a href="https://sportsbook1.gamting.com" className={styles.primaryButton}>
              Start Betting Now
            </a>
            <a href="#platforms" className={styles.secondaryButton}>
              Explore Platforms
            </a>
          </div>

          <div className={styles.trustBadges}>
            <div className={styles.badge}>
              <span className={styles.badgeIcon}>🏆</span>
              <span>Licensed & Regulated</span>
            </div>
            <div className={styles.badge}>
              <span className={styles.badgeIcon}>⚡</span>
              <span>Instant Withdrawals</span>
            </div>
            <div className={styles.badge}>
              <span className={styles.badgeIcon}>🔒</span>
              <span>Secure Platform</span>
            </div>
          </div>
        </div>
      </section>

      {/* Platforms Section */}
      <section id="platforms" className={styles.platforms}>
        <div className="container">
          <h2 className={styles.sectionTitle}>
            <span className={styles.goldText}>Our Premium</span> Gaming Platforms
          </h2>
          <p className={styles.sectionSubtitle}>
            Access multiple premium betting experiences under one trusted brand
          </p>

          <div className={styles.platformsGrid}>
            {/* Sportsbook */}
            <article className={styles.platformCard}>
              <div className={styles.platformImage}>
                <Image
                  src="https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=1200&auto=format&fit=crop"
                  alt="Gamting Sportsbook - Live sports betting"
                  width={600}
                  height={400}
                  quality={85}
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <div className={styles.platformContent}>
                <h3>Gamting Sportsbook</h3>
                <p>Bet on 50+ sports with competitive odds, live betting, and instant cash-out options. Pre-match and in-play markets available 24/7.</p>
                <ul className={styles.featureList}>
                  <li>Live betting & streaming</li>
                  <li>50+ sports & 1000+ markets</li>
                  <li>Instant cash-out</li>
                  <li>Best odds guaranteed</li>
                </ul>
                <a href="https://sportsbook1.gamting.com" className={styles.platformButton}>
                  Visit Sportsbook →
                </a>
              </div>
            </article>

            {/* Exchange */}
            <article className={styles.platformCard}>
              <div className={styles.platformImage}>
                <Image
                  src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=1200&auto=format&fit=crop"
                  alt="Gamting Exchange - Betting exchange platform"
                  width={600}
                  height={400}
                  quality={85}
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <div className={styles.platformContent}>
                <h3>Gamting Exchange</h3>
                <p>Trade bets like a pro with our advanced exchange platform. Set your own odds, back or lay, and enjoy zero-margin betting.</p>
                <ul className={styles.featureList}>
                  <li>Peer-to-peer betting</li>
                  <li>Set your own odds</li>
                  <li>Zero margin markets</li>
                  <li>Advanced trading tools</li>
                </ul>
                <a href="https://exchange.gamting.com" className={styles.platformButton}>
                  Visit Exchange →
                </a>
              </div>
            </article>

            {/* Casino */}
            <article className={styles.platformCard}>
              <div className={styles.platformImage}>
                <Image
                  src="https://images.unsplash.com/photo-1596838132731-3301c3fd4317?q=80&w=1200&auto=format&fit=crop"
                  alt="Gamting Casino - Online casino games"
                  width={600}
                  height={400}
                  quality={85}
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <div className={styles.platformContent}>
                <h3>Gamting Casino</h3>
                <p>Premium casino experience with 2000+ games from top providers. Live dealers, slots, table games, and exclusive jackpots.</p>
                <ul className={styles.featureList}>
                  <li>2000+ casino games</li>
                  <li>Live dealer tables</li>
                  <li>Progressive jackpots</li>
                  <li>Top game providers</li>
                </ul>
                <a href="https://casino.gamting.com" className={styles.platformButton}>
                  Visit Casino →
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className={styles.features}>
        <div className="container">
          <h2 className={styles.sectionTitle}>
            Why Choose <span className={styles.goldText}>Gamting</span>
          </h2>

          <div className={styles.featuresGrid}>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>⚡</div>
              <h3>Lightning Fast Payouts</h3>
              <p>Instant withdrawals to your preferred payment method. Your winnings, your way, within minutes.</p>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>📱</div>
              <h3>Mobile Optimized</h3>
              <p>Seamless betting experience across all devices. iOS, Android, and desktop - bet anywhere, anytime.</p>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>🎁</div>
              <h3>Premium Bonuses</h3>
              <p>Exclusive welcome bonuses, loyalty rewards, and VIP treatment for our valued players.</p>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>🔐</div>
              <h3>Bank-Grade Security</h3>
              <p>SSL encryption, secure payments, and responsible gaming tools to protect your experience.</p>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>💬</div>
              <h3>24/7 Support</h3>
              <p>Expert support team available round the clock via live chat, email, and phone.</p>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>🌍</div>
              <h3>Global Markets</h3>
              <p>Access international sports, leagues, and events from every corner of the world.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.cta}>
        <div className="container">
          <div className={styles.ctaContent}>
            <h2>Ready to Start Winning?</h2>
            <p>Join thousands of players who trust Gamting for their betting experience</p>
            <div className={styles.ctaButtons}>
              <a href="https://sportsbook1.gamting.com" className={styles.ctaPrimary}>
                Create Free Account
              </a>
              <a href="#platforms" className={styles.ctaSecondary}>
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.footerGrid}>
            <div className={styles.footerBrand}>
              <h3>Gamting Sports</h3>
              <p>Your trusted destination for premium sports betting, casino games, and exchange betting since 2024.</p>
            </div>

            <div className={styles.footerLinks}>
              <h4>Platforms</h4>
              <ul>
                <li><a href="https://sportsbook1.gamting.com">Sportsbook</a></li>
                <li><a href="https://exchange.gamting.com">Exchange</a></li>
                <li><a href="https://casino.gamting.com">Casino</a></li>
              </ul>
            </div>

            <div className={styles.footerLinks}>
              <h4>Support</h4>
              <ul>
                <li><a href="#help">Help Center</a></li>
                <li><a href="#contact">Contact Us</a></li>
                <li><a href="#responsible">Responsible Gaming</a></li>
              </ul>
            </div>

            <div className={styles.footerLinks}>
              <h4>Legal</h4>
              <ul>
                <li><a href="#terms">Terms & Conditions</a></li>
                <li><a href="#privacy">Privacy Policy</a></li>
                <li><a href="#licenses">Licenses</a></li>
              </ul>
            </div>
          </div>

          <div className={styles.footerBottom}>
            <p>&copy; 2024 Gamting Sports. All rights reserved. Gamble responsibly. 18+</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
