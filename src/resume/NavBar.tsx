import { JSX, useState } from "react";
import { CloseIcon, MenuIcon, SendIcon } from "./Icons";
import { DownloadResume } from "./MattBadge";
import { getImage } from "./Utils";


interface INavBarProps {
  pages: IPageConfig[];
  currentPage: string;
  showContact: boolean;
  setShowContact(val: boolean): void;
  setCurrentPage(page: string): void;
}

export interface IPageConfig {
  key: string;
  header: string;
  anchor: string;
}

export function NavBar(props: INavBarProps): JSX.Element {
  const { currentPage, pages, setCurrentPage, showContact, setShowContact } = props;
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  return (
    <header className="nav">
      <nav className="container nav__inner" aria-label="Main">
        <a className="wordmark" href="#top" aria-label="Matt Brown, back to top">
          <img src={getImage("mtbiconsmall")} alt="" width="44" height="29" />
          Matt Brown
        </a>
        <ul className="nav__links">
          {pages.map((pageConfig) =>
            <li key={pageConfig.key}>
              <a
                href={`#${pageConfig.anchor}`}
                aria-current={currentPage == pageConfig.key ? "true" : undefined}
                onClick={() => setCurrentPage(pageConfig.key)}
              >
                {pageConfig.header}
              </a>
            </li>
          )}
        </ul>
        <div className="nav__actions">
          <button
            type="button"
            className="btn"
            onClick={() => { setShowContact(!showContact) }}
          >
            Contact Matt
            <SendIcon />
          </button>
        </div>
        <button
          type="button"
          className="icon-btn nav__menu"
          aria-label="Open menu"
          aria-expanded={isMobileNavOpen}
          aria-controls="mobile-nav"
          onClick={() => setIsMobileNavOpen(true)}
        >
          <MenuIcon />
        </button>
        {isMobileNavOpen &&
          <div className="nav__panel" id="mobile-nav">
            <div className="nav__panel-head">
              <button
                type="button"
                className="icon-btn"
                aria-label="Close menu"
                onClick={() => setIsMobileNavOpen(false)}
              >
                <CloseIcon />
              </button>
            </div>
            <ul>
              {pages.map((pageConfig) =>
                <li key={pageConfig.key}>
                  <a
                    href={`#${pageConfig.anchor}`}
                    onClick={() => {
                      setCurrentPage(pageConfig.key);
                      setIsMobileNavOpen(false);
                    }}
                  >
                    {pageConfig.header}
                  </a>
                </li>
              )}
            </ul>
            <div className="actions">
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => { setIsMobileNavOpen(false); setShowContact(true); }}
              >
                Contact Matt
                <SendIcon />
              </button>
              <DownloadResume />
            </div>
          </div>
        }
      </nav>
    </header>
  )
}
