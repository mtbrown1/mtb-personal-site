import { useEffect, useState } from 'react';
import { ContactMe } from './ContactMe';
import { Education } from './Education';
import { Experience } from './Experience';
import { SendIcon } from './Icons';
import { Colophon, Elsewhere, Info, OtherWork } from './Info';
import MattBadge, { DownloadResume } from './MattBadge';
import { IPageConfig, NavBar } from './NavBar';
import { Skills } from './Skills';
import { getImage } from './Utils';

interface IResumeProps {
  linkedPage?: string;
}

// In page order, so the nav reads top to bottom like the page.
const pages: Array<IPageConfig> = [
  {
    key: "info",
    header: "About Matt",
    anchor: "about",
  },
  {
    key: "links",
    header: 'Links',
    anchor: "elsewhere",
  },
  {
    key: "experience",
    header: 'Experience',
    anchor: "experience",
  },
  {
    key: "work",
    header: 'Other work',
    anchor: "work",
  },
  {
    key: "languages",
    header: 'Skills',
    anchor: "skills",
  },
  {
    key: "education",
    header: 'Education',
    anchor: "education",
  },
];

function Resume(props: IResumeProps) {
  const { linkedPage = "info" } = props
  const [currentPage, setCurrentPage] = useState(linkedPage === "info" ? "" : linkedPage);
  const [showContact, setShowContact] = useState(false);

  // The /skills, /exp and /edu routes land on their section of the one page.
  useEffect(() => {
    if (linkedPage === "info") return;
    const anchor = pages.find(page => page.key === linkedPage)?.anchor;
    if (anchor) document.getElementById(anchor)?.scrollIntoView();
  }, [linkedPage]);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <NavBar
        pages={pages}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        showContact={showContact}
        setShowContact={setShowContact}
      />
      <main id="main">
        <MattBadge onContact={() => setShowContact(true)} />
        <Info />
        <Elsewhere />
        <Experience />
        <OtherWork />
        <Skills />
        <Education />
      </main>
      <footer className="footer">
        <div className="container footer__grid">
          <a className="wordmark" href="#top" aria-label="Matt Brown, back to top">
            <img src={getImage("mtbicon")} alt="" width="72" height="47" />
            Matt Brown
          </a>
          <div className="footer__side">
            <div className="actions">
              <button type="button" className="btn btn--primary" onClick={() => setShowContact(true)}>
                Contact Matt
                <SendIcon />
              </button>
              <DownloadResume />
            </div>
            <Colophon />
          </div>
        </div>
      </footer>
      <ContactMe show={showContact} setShow={setShowContact} />
    </>
  )
}

export default Resume
