import { JSX } from "react";
import reactStringReplace from "react-string-replace";
import { usePortfolioItems } from "../hooks/usePortfolioItems";
import { getImage, getImageFor, getYearsExperience } from "./Utils";

interface ILinkConfig {
    display: string;
    url: string;
}

function formatLinks(text: string, links: { [key: string]: ILinkConfig }): JSX.Element {
    const replaced = reactStringReplace(text, /\{(\w+)\}/g, (match, i) => {
        const linkConfig = links[match]
        return <a key={`${match}-${i}`} href={linkConfig.url} target="_blank" rel="noopener noreferrer">{linkConfig.display}</a>
    })
    return <>{replaced}</>;
}

const links: { [key: string]: ILinkConfig } = {
    aifoundry: {
        display: "AI Foundry",
        url: "https://ai.azure.com/"
    },
    mlstudio: {
        display: "ML Studio",
        url: "https://ml.azure.com/"
    },
    vite: {
        display: "Vite",
        url: "https://vite.dev/guide/"
    },
    azurewebapp: {
        display: "Static Web App",
        url: "https://learn.microsoft.com/en-us/azure/static-web-apps/"
    }
}

const descriptionText = [
    `I am an experienced software developer with a focus on front-end web technologies.  In my ${getYearsExperience()} years of experience, I have worked with a diverse set of technologies, acting in roles spanning development, technical leadership, and project management.  My most recent role was working on Microsoft Azure's {aifoundry} and {mlstudio}, developing new features to improve user experience, and often working with deadlines such as live demonstrations in the Microsoft Ignite conference.`,
    "This personal website is my own creation.  I utilized {vite} to create an initial codebase, built the application using React and Typescript, then deployed in Microsoft Azure as a {azurewebapp}.",
]

interface IInfoIconConfig {
    label: string;
    name: string;
    url: string;
    description: string;
}

function InfoIcon(config: IInfoIconConfig): JSX.Element {
    const { label, name, url, description } = config;
    return (
        <li>
            <a className="linkrow" href={url} target="_blank" rel="noopener noreferrer">
                <img
                    src={getImageFor(label)}
                    alt={`${label} logo`}
                    width="48"
                    height="48"
                    loading="lazy"
                />
                <span className="linkrow__name">{name}</span>
                <span className="linkrow__desc">{description}</span>
            </a>
        </li>
    )
}

/** About Matt: the photograph beside the About text. */
export function Info(): JSX.Element {
    return (
        <section id="about" className="section" aria-labelledby="about-head">
            <div className="container">
                <div className="section-head opens">
                    <h2 id="about-head">About Matt</h2>
                </div>
                <div className="who__grid">
                    <figure className="photo who__photo" data-slot="portrait" data-alt="Matt outdoors, looking at the camera">
                        <img
                            src={getImage("mtbcanoeing")}
                            width="1204"
                            height="903"
                            alt="Matt Brown in a canoe on a tree-lined river"
                            loading="lazy"
                            style={{ objectPosition: "62% 50%" }}
                        />
                    </figure>
                    <div className="who__text">
                        <p className="who__about">{formatLinks(descriptionText[0], links)}</p>
                        <ul className="facts">
                            <li>Experience from development to project management</li>
                            <li>Love for working with great people and great teams</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}

// This résumé site is itself in the KB portfolio; it is left out here.
const RESUME_SITE_HOSTS = ["mattbrownsoftware.dev"];

function hostOf(url: string): string {
    try {
        return new URL(url).hostname.replace(/^www\./, "");
    } catch {
        return url;
    }
}

/** Other work: the KB Solutions portfolio, read live from the content site. */
export function OtherWork(): JSX.Element {
    const { status, items } = usePortfolioItems();
    const work = items.filter(item => {
        const host = hostOf(item.url);
        return !RESUME_SITE_HOSTS.includes(host) && host !== window.location.hostname;
    });

    let content: JSX.Element;
    if (status === "loading") {
        content = <p className="works__status" role="status">Loading recent work…</p>;
    } else if (status === "error" || work.length === 0) {
        content = (
            <p className="works__status">
                Recent work could not load just now. It is on the <a href="https://kbsolutions.llc/" target="_blank" rel="noopener noreferrer">KB Solutions site</a>.
            </p>
        );
    } else {
        content = (
            <ul className="works">
                {work.map(item =>
                    <li key={item.id} className="work">
                        {item.image &&
                            <figure className="work__figure">
                                <img src={item.image.url} alt={`${item.label}`} width="640" height="400" loading="lazy" />
                            </figure>
                        }
                        <h3 className="work__name">{item.label}</h3>
                        <p className="work__desc">{item.description}</p>
                        <a className="work__link" href={item.url} target="_blank" rel="noopener noreferrer">Visit {hostOf(item.url)}</a>
                    </li>
                )}
            </ul>
        );
    }

    return (
        <section id="work" className="section" aria-labelledby="work-head" aria-busy={status === "loading"}>
            <div className="container">
                <div className="section-head opens">
                    <h2 id="work-head">Other work</h2>
                </div>
                {content}
            </div>
        </section>
    );
}

/** Where to find Matt online. */
export function Elsewhere(): JSX.Element {
    const findme = [
        { label: "linkedin", name: "LinkedIn", url: "https://www.linkedin.com/in/matthew-brown-01160346/", description: "linkedin.com/in/matthew-brown-01160346" },
        { label: "github", name: "GitHub", url: "https://github.com/mtbrown1", description: "github.com/mtbrown1" },
        { label: "kbsolutionsllc", name: "KB Solutions", url: "https://kbsolutions.llc/", description: "My company. We design and build fast, accessible websites and custom web apps for small businesses and organizations." }
    ]
    return (
        <section id="elsewhere" className="section" aria-labelledby="elsewhere-head">
            <div className="container">
                <div className="section-head opens">
                    <h2 id="elsewhere-head">Find Matt online</h2>
                </div>
                <ul className="linkrows">
                    {findme.map(link =>
                        <InfoIcon key={link.label} {...link} />
                    )}
                </ul>
            </div>
        </section>
    );
}

export function Colophon(): JSX.Element {
    return (
        <div className="colophon">
            <p>{formatLinks(descriptionText[1], links)}</p>
        </div>
    );
}
