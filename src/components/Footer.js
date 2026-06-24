import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&family=Space+Mono:wght@700&display=swap');

        .cf-footer {
          background: #1C2B2E;
          color: #fff;
          font-family: 'Outfit', sans-serif;
          padding: 88px 24px 40px;
          position: relative;
          overflow: hidden;
        }

        /* Teal-sage gradient top line */
        .cf-footer::before {
          content: '';
          position: absolute; top: 0; left: 0; right: 0; height: 2px;
          background: linear-gradient(90deg, transparent, #4B707A 30%, #7F9C8E 55%, #C5D9A4 75%, transparent);
        }

        /* Ambient glow */
        .cf-footer-glow {
          position: absolute; top: -60px; left: 50%;
          transform: translateX(-50%);
          width: 600px; height: 280px;
          background: radial-gradient(ellipse, rgba(75,112,122,0.1) 0%, transparent 70%);
          pointer-events: none;
        }

        /* Watermark */
        .cf-footer-watermark {
          position: absolute; bottom: 28px; right: -16px;
          font-size: 10vw; font-weight: 900;
          color: rgba(255,255,255,0.025);
          letter-spacing: -0.05em; pointer-events: none; user-select: none; line-height: 1;
          font-family: 'Outfit', sans-serif;
        }

        .cf-footer-inner {
          max-width: 1280px; margin: 0 auto; position: relative; z-index: 1;
        }

        .cf-footer-grid {
          display: grid;
          grid-template-columns: 1.8fr 1fr 1fr 1.5fr;
          gap: 52px; margin-bottom: 60px;
        }
        @media (max-width: 960px) { .cf-footer-grid { grid-template-columns: 1fr 1fr; gap: 36px; } }
        @media (max-width: 560px) { .cf-footer-grid { grid-template-columns: 1fr; gap: 30px; } }

        /* ── Brand ── */
        .cf-footer-logo {
          font-family: 'Outfit', sans-serif;
          font-weight: 900; font-size: 1.5rem; letter-spacing: -0.04em;
          color: #fff; margin-bottom: 14px;
          display: inline-flex; align-items: center;
          text-decoration: none; transition: opacity 0.25s;
        }
        .cf-footer-logo:hover { opacity: 0.85; }
        .cf-footer-logo span { color: #a8dede; }

        .cf-footer-desc {
          font-size: 0.875rem; color: rgba(255,255,255,0.32);
          line-height: 1.78; font-weight: 400; margin-bottom: 26px;
        }

        /* Socials */
        .cf-socials { display: flex; gap: 8px; }
        .cf-social-btn {
          width: 36px; height: 36px; border-radius: 10px;
          background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08);
          display: flex; align-items: center; justify-content: center;
          color: rgba(255,255,255,0.4); text-decoration: none;
          transition: all 0.25s ease;
        }
        .cf-social-btn:hover {
          background: rgba(75,112,122,0.22); border-color: rgba(75,112,122,0.45);
          color: #fff; transform: translateY(-2px);
        }

        /* ── Column headings ── */
        .cf-footer-col-title {
          font-family: 'Space Mono', monospace;
          font-size: 0.6rem; letter-spacing: 0.22em; text-transform: uppercase;
          color: rgba(107,154,168,0.8); margin-bottom: 20px; font-weight: 700; display: block;
        }

        /* ── Links ── */
        .cf-footer-link {
          display: flex; align-items: center; gap: 0;
          font-size: 0.875rem; font-weight: 500;
          color: rgba(255,255,255,0.32); text-decoration: none;
          margin-bottom: 12px; padding-left: 0;
          position: relative; transition: all 0.22s ease;
        }
        .cf-footer-link::before {
          content: ''; display: inline-block;
          width: 0; height: 1.5px; border-radius: 99px;
          background: #6B9AA8; margin-right: 0;
          transition: all 0.22s ease; vertical-align: middle;
          flex-shrink: 0; overflow: hidden;
        }
        .cf-footer-link:hover { color: rgba(255,255,255,0.82); padding-left: 14px; }
        .cf-footer-link:hover::before { width: 8px; margin-right: 6px; }

        /* ── Newsletter ── */
        .cf-newsletter-desc {
          font-size: 0.85rem; color: rgba(255,255,255,0.32);
          font-weight: 400; margin-bottom: 14px; line-height: 1.65;
        }
        .cf-newsletter-row {
          display: flex; border-radius: 12px; overflow: hidden;
          border: 1px solid rgba(107,154,168,0.2);
          transition: border-color 0.25s;
        }
        .cf-newsletter-row:focus-within {
          border-color: rgba(107,154,168,0.5);
          box-shadow: 0 0 0 3px rgba(75,112,122,0.1);
        }
        .cf-newsletter-input {
          flex: 1; background: rgba(255,255,255,0.04); border: none;
          padding: 11px 14px; font-family: 'Outfit', sans-serif;
          font-size: 0.85rem; color: #fff; outline: none;
        }
        .cf-newsletter-input::placeholder { color: rgba(255,255,255,0.2); }
        .cf-newsletter-btn {
          background: linear-gradient(135deg, #4B707A, #2D5561); border: none;
          padding: 11px 16px; cursor: pointer; transition: all 0.25s;
          color: #fff; display: flex; align-items: center; justify-content: center; flex-shrink: 0;
        }
        .cf-newsletter-btn:hover { background: linear-gradient(135deg, #5E8A95, #3D6570); }

        /* ── Bottom ── */
        .cf-footer-divider {
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(107,154,168,0.15) 20%, rgba(107,154,168,0.15) 80%, transparent);
          margin-bottom: 28px;
        }
        .cf-footer-bottom {
          display: flex; align-items: center; justify-content: space-between;
          flex-wrap: wrap; gap: 12px;
        }
        .cf-footer-copy {
          font-family: 'Space Mono', monospace; font-size: 0.58rem;
          letter-spacing: 0.1em; text-transform: uppercase; color: rgba(255,255,255,0.18);
        }
        .cf-footer-bottom-links { display: flex; gap: 20px; }
        .cf-footer-bottom-link {
          font-family: 'Space Mono', monospace; font-size: 0.56rem;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: rgba(255,255,255,0.18); text-decoration: none; transition: color 0.22s;
        }
        .cf-footer-bottom-link:hover { color: rgba(107,154,168,0.7); }
      `}</style>

      <footer className="cf-footer">
        <div className="cf-footer-glow" />
        <div className="cf-footer-watermark">CONF</div>

        <div className="cf-footer-inner">
          <div className="cf-footer-grid">

            {/* Brand */}
            <div>
              <Link to="/" className="cf-footer-logo">Conf<span>Forum</span></Link>
              <p className="cf-footer-desc">
                The premier platform for academic conference management and research collaboration worldwide.
              </p>
              <div className="cf-socials">
                <a href="#" className="cf-social-btn" aria-label="Twitter">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
                <a href="#" className="cf-social-btn" aria-label="LinkedIn">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
                <a href="#" className="cf-social-btn" aria-label="GitHub">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <span className="cf-footer-col-title">Quick Links</span>
              <Link to="/" className="cf-footer-link">Home</Link>
              <Link to="/all-conferences" className="cf-footer-link">Conferences</Link>
              <Link to="/learn-more" className="cf-footer-link">About Us</Link>
              <Link to="/contact" className="cf-footer-link">Contact</Link>
            </div>

            {/* Resources */}
            <div>
              <span className="cf-footer-col-title">Resources</span>
              <Link to="/help" className="cf-footer-link">Help Center</Link>
              <Link to="/privacy" className="cf-footer-link">Privacy Policy</Link>
              <Link to="/terms" className="cf-footer-link">Terms of Service</Link>
            </div>

            {/* Newsletter */}
            <div>
              <span className="cf-footer-col-title">Stay Connected</span>
              <p className="cf-newsletter-desc">
                Subscribe for conference updates, calls for papers, and announcements.
              </p>
              <div className="cf-newsletter-row">
                <input type="email" placeholder="your@email.com" className="cf-newsletter-input" />
                <button className="cf-newsletter-btn">
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div className="cf-footer-divider" />
          <div className="cf-footer-bottom">
            <p className="cf-footer-copy">&copy; {new Date().getFullYear()} ConfForum. All rights reserved.</p>
            <div className="cf-footer-bottom-links">
              <Link to="/privacy" className="cf-footer-bottom-link">Privacy</Link>
              <Link to="/terms" className="cf-footer-bottom-link">Terms</Link>
              <Link to="/contact" className="cf-footer-bottom-link">Contact</Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;