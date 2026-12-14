import { JSX } from "react";
import resume from "../assets/MTBResume.pdf";
import { DownloadIcon, SendIcon } from "./Icons";
import { getYearsExperience } from "./Utils";

export function DownloadResume(): JSX.Element {
    const onButtonClick = () => {
        const alink = document.createElement("a");
        alink.href = resume;
        alink.download = "MTBResume.pdf";
        document.body.appendChild(alink);
        alink.click();
        document.body.removeChild(alink);
    };
    return (
        <button type="button" className="btn"onClick={onButtonClick}>
            Download resume
            <DownloadIcon />
        </button>
    );
}

export interface IMattBadgeProps {
    minimize?: boolean;
    onContact(): void;
}

function MattBadge(props: IMattBadgeProps): JSX.Element {
    const { onContact } = props;
    const yearsExperience = getYearsExperience();

    return (
        <section className="hero" aria-labelledby="hero-head">
            <div className="container hero__inner">
                <div className="hero__head">
                    <h1 id="hero-head">Matt Brown</h1>
                    <div className="hero__intro">
                        <p className="lead">
                            Software engineer with {yearsExperience} years of experience, focused on JavaScript and TypeScript.
                        </p>
                        <div className="actions">
                            <button type="button" className="btn btn--primary" onClick={onContact}>
                                Contact Matt
                                <SendIcon />
                            </button>
                            <DownloadResume />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default MattBadge
