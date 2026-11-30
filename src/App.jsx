import { useEffect } from "react";
import { cars, kitOptions, siteConfig } from "./siteConfig.js";

function KitSignupForm() {
  useEffect(() => {
    if (document.querySelector("script[data-kit-loader]")) return;

    const script = document.createElement("script");
    script.src = siteConfig.kitScriptUrl;
    script.async = true;
    script.dataset.kitLoader = "true";
    document.body.appendChild(script);
  }, []);

  return (
    <div className="form-shell">
      <p className="form-kicker">Where should we send your early-access link?</p>

      <form
        action={siteConfig.kitFormAction}
        className="seva-form formkit-form"
        method="post"
        noValidate
        data-sv-form="10261124"
        data-uid="5dbd4a8f62"
        data-format="inline"
        data-version="5"
        data-options={JSON.stringify(kitOptions)}
        aria-label="MotorShare priority access signup"
      >
        <ul
          className="formkit-alert formkit-alert-error"
          data-element="errors"
          data-group="alert"
          aria-live="polite"
        />
        <div className="formkit-fields" data-element="fields" data-stacked="true">
          <div className="formkit-field">
            <label htmlFor="first-name">First name</label>
            <input
              id="first-name"
              className="formkit-input"
              name="fields[first_name]"
              autoComplete="given-name"
              required
              placeholder="Your first name"
              type="text"
            />
          </div>

          <div className="formkit-field">
            <label htmlFor="email-address">Your best email address</label>
            <input
              id="email-address"
              className="formkit-input"
              name="email_address"
              autoComplete="email"
              inputMode="email"
              required
              placeholder="you@example.com"
              type="email"
              aria-describedby="email-hint"
            />
          </div>

          <button className="formkit-submit" data-element="submit" type="submit">
            <span className="formkit-spinner" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span>Get priority access</span>
          </button>
        </div>
      </form>

      <p className="form-note" id="email-hint">
        <strong>Use the inbox you actually check.</strong> You&apos;ll need to confirm your email so
        your early-access alert reaches you.
      </p>
      <p className="form-legal">
        By joining, you agree to receive launch updates from MotorShare. Unsubscribe at any time. See
        our{" "}
        <a href={siteConfig.privacyUrl} target="_blank" rel="noreferrer">
          Privacy Policy
        </a>
        .
      </p>
    </div>
  );
}

function App() {
  return (
    <>
      <a className="skip-link" href="#priority-access">
        Skip to priority signup
      </a>

      <header className="site-header" aria-label="MotorShare header">
        <div className="site-header__inner shell">
          <a className="brand" href="https://www.motorshare.co.nz/" aria-label="MotorShare home">
            <img src={siteConfig.brandLogo} width="215" height="37" alt="MotorShare" />
          </a>
          <a className="header-cta" href="#priority-access">
            Get priority access
          </a>
        </div>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <img
            className="hero__image"
            src={siteConfig.images.hero}
            width="1536"
            height="1024"
            alt="An orange Toyota Supra, yellow Mitsubishi Lancer Evolution and pink Honda S2000 together in an Auckland garage"
            fetchPriority="high"
          />
          <div className="hero__shade" aria-hidden="true" />

          <div className="shell">
            <div className="hero__content">
              <p className="eyebrow">Auckland · Coming soon</p>
              <h1 id="hero-title">
                Three icons.<span>Your turn.</span>
              </h1>
              <p className="hero__intro">
                For the first time, get behind the wheel of three of the world&apos;s most recognisable
                movie-car replicas—right here in Auckland.
              </p>
              <div className="hero__actions">
                <a className="button" href="#priority-access">
                  Beat the crowd
                </a>
                <span className="age-note">Available to drivers aged 25+</span>
              </div>
            </div>
          </div>

          <div className="launch-line" aria-hidden="true" />
          <div className="model-rail" aria-hidden="true">
            Orange Supra &nbsp; // &nbsp; Pink S2000 &nbsp; // &nbsp; Yellow Evo &nbsp; // &nbsp; Auckland
          </div>
        </section>

        <section className="signup-wrap" id="priority-access" aria-labelledby="signup-title">
          <div className="shell signup-card">
            <div className="signup-copy">
              <p className="eyebrow">The priority lane</p>
              <h2 id="signup-title">
                Beat the<span>crowd.</span>
              </h2>
              <p>
                Public bookings will move fast. Join the priority list and we&apos;ll let you know before
                everyone else when these cars are ready to hire.
              </p>
              <div className="signup-copy__promise">
                No filler. Just the launch alert and the essential details you need to get in first.
              </div>
            </div>
            <KitSignupForm />
          </div>
        </section>

        <section className="garage" aria-labelledby="garage-title">
          <div className="shell">
            <div className="garage__intro">
              <div>
                <p className="eyebrow">The first three</p>
                <h2 id="garage-title">Pick your icon.</h2>
              </div>
              <p>Three unmistakable builds. One rare chance to experience them from the driver&apos;s seat.</p>
            </div>

            <div className="car-grid">
              {cars.map((car) => (
                <article className="car-card" key={car.name}>
                  <img
                    src={car.image}
                    width={car.width}
                    height={car.height}
                    alt={car.alt}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="car-card__copy">
                    <span className="car-card__type">{car.type}</span>
                    <h3>{car.name}</h3>
                    <p>{car.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="final-cta" aria-labelledby="last-call-title">
          <div className="shell final-cta__inner">
            <h2 id="last-call-title">
              Be first.<br />Drive sooner.
            </h2>
            <a className="button" href="#priority-access">
              Join the priority list
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell site-footer__inner">
          <div>
            <img src={siteConfig.brandLogo} width="215" height="37" alt="MotorShare" />
            <p>Auckland, New Zealand</p>
          </div>
          <div>
            <p>
              Drivers must be 25 years or older. Vehicle availability and MotorShare&apos;s standard hire
              eligibility requirements apply.
            </p>
            <p>
              This promotion is independently operated by MotorShare. MotorShare is not affiliated with,
              endorsed by, or sponsored by the Fast &amp; Furious film franchise or its rights holders.
              Vehicle imagery shows independently owned replicas.
            </p>
            <p>
              <a href={siteConfig.privacyUrl} target="_blank" rel="noreferrer">
                Privacy Policy
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
