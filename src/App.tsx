import './App.css'

function App() {
  return (
    <div className="md-page">
      <header className="md-header">
        <div className="md-header__left">
          <div className="md-brand">
            <div className="md-brand__icon" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="g" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#66D24B" />
                    <stop offset="1" stopColor="#1FA34A" />
                  </linearGradient>
                </defs>
                <path d="M12.05 2.5c1.09-1.9 3.81-1.9 4.9 0l1.6 2.78c.43.75 1.23 1.2 2.1 1.2h3.2c2.19 0 3.56 2.38 2.46 4.26l-1.6 2.78c-.43.75-.43 1.67 0 2.42l1.6 2.78c1.1 1.88-.27 4.26-2.46 4.26h-3.2c-.87 0-1.67.45-2.1 1.2l-1.6 2.78c-1.09 1.9-3.81 1.9-4.9 0l-1.6-2.78a2.42 2.42 0 0 0-2.1-1.2H4.65c-2.19 0-3.56-2.38-2.46-4.26l1.6-2.78c.43-.75.43-1.67 0-2.42l-1.6-2.78C.09 8.86 1.46 6.48 3.65 6.48h3.2c.87 0 1.67-.45 2.1-1.2l1.6-2.78Z" fill="url(#g)"/>
                <path d="M12 8.2c0-.66.54-1.2 1.2-1.2h1.6c.66 0 1.2.54 1.2 1.2v2.6h2.6c.66 0 1.2.54 1.2 1.2v1.6c0 .66-.54 1.2-1.2 1.2H16v2.6c0 .66-.54 1.2-1.2 1.2h-1.6c-.66 0-1.2-.54-1.2-1.2v-2.6H9.4c-.66 0-1.2-.54-1.2-1.2v-1.6c0-.66.54-1.2 1.2-1.2H12V8.2Z" fill="#ffffff"/>
              </svg>
            </div>
            <div className="md-brand__text">MedQbit</div>
          </div>

          <nav className="md-nav" aria-label="Primary">
            <a className="md-nav__item md-nav__item--active" href="#">Dashboard</a>
            <a className="md-nav__item" href="#">Features</a>
            <a className="md-nav__item" href="#">Help &amp; Support</a>
            <a className="md-nav__item" href="#">Settings</a>
          </nav>
        </div>

        <div className="md-header__right">
          <button className="md-icon-btn" aria-label="Notifications" type="button">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M12 22a2.5 2.5 0 0 0 2.45-2h-4.9A2.5 2.5 0 0 0 12 22Z" fill="#111827"/>
              <path d="M18 16v-5a6 6 0 1 0-12 0v5l-2 2v1h16v-1l-2-2Z" fill="#111827" opacity="0.85"/>
              <circle cx="18.5" cy="6.2" r="2.3" fill="#E11D48"/>
            </svg>
          </button>
          <div className="md-user">
            <div className="md-user__avatar" aria-hidden="true">
              <span>G</span>
            </div>
            <div className="md-user__meta">
              <div className="md-user__name">Gary Oldman</div>
              <div className="md-user__email">gary.oldman@gmail.com</div>
            </div>
          </div>
        </div>
      </header>

      <main className="md-main">
        <section className="md-filters" aria-label="Compliance Filters">
          <div className="md-field">
            <label className="md-label" htmlFor="complianceModel">
              Compliance Model<span className="md-required">*</span>
            </label>
            <div className="md-control">
              <select id="complianceModel" className="md-select" defaultValue="Compliance Model 01">
                <option>Compliance Model 01</option>
                <option>Compliance Model 02</option>
              </select>
            </div>
          </div>
          <div className="md-field">
            <label className="md-label" htmlFor="complianceCode">
              Compliance Code<span className="md-required">*</span>
            </label>
            <div className="md-control">
              <input
                id="complianceCode"
                className="md-input"
                defaultValue="DFH56AB78956CV"
              />
            </div>
          </div>
        </section>

        <section className="md-cards" aria-label="Dashboard Cards">
          <article className="md-card">
            <div className="md-card__icon" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 7.5h10V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-1.5H7" stroke="#1F8E3A" strokeWidth="1.8" strokeLinecap="round"/>
                <path d="M10 12h10M16 9l4 3-4 3" stroke="#1F8E3A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="md-card__label">CMS HCPCS Code</div>
            <div className="md-card__value">E0616</div>
          </article>

          <article className="md-card">
            <div className="md-card__icon" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 3h8a2 2 0 0 1 2 2v16l-6-3-6 3V5a2 2 0 0 1 2-2Z" stroke="#1F8E3A" strokeWidth="1.8" strokeLinejoin="round"/>
                <path d="M9 8h6M9 12h6" stroke="#1F8E3A" strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
            </div>
            <div className="md-card__label">Compliance Result</div>
            <div className="md-card__value md-card__value--success">Compliant</div>
          </article>

          <article className="md-card">
            <div className="md-card__icon" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2l3 6 6 .9-4.5 4.3 1.1 6L12 16.9 6.4 19.2l1.1-6L3 8.9 9 8l3-6Z" stroke="#1F8E3A" strokeWidth="1.7" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="md-card__label">Confidence Score</div>
            <div className="md-score">
              <div className="md-score__value">40%</div>
              <div className="md-score__bar" role="progressbar" aria-valuenow={40} aria-valuemin={0} aria-valuemax={100}>
                <div className="md-score__fill" style={{ width: '40%' }} />
              </div>
            </div>
          </article>

          <article className="md-card">
            <div className="md-card__label md-card__label--lg">Scan QR</div>
            <div className="md-qr">
              <div className="md-qr__code" aria-hidden="true">
                <svg width="96" height="96" viewBox="0 0 96 96" xmlns="http://www.w3.org/2000/svg">
                  <rect width="96" height="96" fill="#ffffff" />
                  <rect x="6" y="6" width="26" height="26" fill="#111827" />
                  <rect x="10" y="10" width="18" height="18" fill="#ffffff" />
                  <rect x="14" y="14" width="10" height="10" fill="#111827" />
                  <rect x="64" y="6" width="26" height="26" fill="#111827" />
                  <rect x="68" y="10" width="18" height="18" fill="#ffffff" />
                  <rect x="72" y="14" width="10" height="10" fill="#111827" />
                  <rect x="6" y="64" width="26" height="26" fill="#111827" />
                  <rect x="10" y="68" width="18" height="18" fill="#ffffff" />
                  <rect x="14" y="72" width="10" height="10" fill="#111827" />
                  <rect x="42" y="42" width="6" height="6" fill="#111827" />
                  <rect x="52" y="42" width="6" height="6" fill="#111827" />
                  <rect x="42" y="52" width="6" height="6" fill="#111827" />
                  <rect x="58" y="52" width="6" height="6" fill="#111827" />
                  <rect x="48" y="58" width="6" height="6" fill="#111827" />
                  <rect x="58" y="64" width="6" height="6" fill="#111827" />
                  <rect x="52" y="70" width="6" height="6" fill="#111827" />
                  <rect x="42" y="70" width="6" height="6" fill="#111827" />
                </svg>
              </div>
              <div className="md-qr__text">Scan this QR<br />code for more info.</div>
            </div>
          </article>
        </section>

        <section className="md-desc" aria-label="Device Description">
          <div className="md-desc__head">
            <div className="md-desc__icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 3h10a2 2 0 0 1 2 2v14H5V5a2 2 0 0 1 2-2Z" stroke="#1F8E3A" strokeWidth="1.8" strokeLinejoin="round"/>
                <path d="M9 21h6" stroke="#1F8E3A" strokeWidth="1.8" strokeLinecap="round"/>
                <path d="M9 7h6M9 11h6" stroke="#1F8E3A" strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
            </div>
            <div className="md-desc__title">Device Description</div>
          </div>

          <div className="md-desc__body">
            <div className="md-desc__name">Cardiac Monitor</div>
            <div className="md-desc__divider" aria-hidden="true" />
            <div className="md-desc__text">
              A portable and advanced cardiac monitoring device designed for continuous real-time tracking of heart rate,
              rhythm, and other vital cardiac parameters. This device is engineered for both clinical and personal use,
              enabling early detection of irregularities such as arrhythmias, tachycardia, or bradycardia.
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
