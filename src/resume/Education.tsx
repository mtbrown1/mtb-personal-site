import moment from "moment";
import { JSX } from "react";
import { getImageFor } from "./Utils";

interface Education {
    schoolName: string;
    schoolLocation: string;
    schoolLogo: string;
    degreeName: string;
    dateAwarded: moment.Moment;
}

export function Education(): JSX.Element {
    const educations: Array<Education> = [
        {
            schoolName: "Johns Hopkins University",
            schoolLocation: "Baltimore, MD",
            schoolLogo: "",
            degreeName: "Master of Science, Computer Science",
            dateAwarded: moment("May 2021", "MMM YYYY")
        },{
            schoolName: "University of Maryland",
            schoolLocation: "College Park, MD",
            schoolLogo: "",
            degreeName: "Bachelor of Science, Computer Science",
            dateAwarded: moment("Dec 2011", "MMM YYYY")
        }
    ]
    return (
        <section id="education" className="section" aria-labelledby="education-head">
            <div className="container">
                <div className="section-head opens">
                    <h2 id="education-head">Two computer science degrees</h2>
                </div>
                <ol className="degrees">
                    {educations.map(edu => <Degree key={edu.schoolName} {...edu} />)}
                </ol>
            </div>
        </section>
    );
}

function Degree(params: Education): JSX.Element {
    const { schoolName, schoolLocation, degreeName, dateAwarded } = params;
    return (
        <li className="degree">
            <p className="degree__year num">{dateAwarded.format("YYYY")}</p>
            <p className="degree__month">Awarded {dateAwarded.format("MMMM YYYY")}</p>
            <h3>{degreeName}</h3>
            <p className="degree__school">
                <img
                    src={getImageFor(schoolName)}
                    alt={`${schoolName} logo`}
                    width="40"
                    height="40"
                    loading="lazy"
                />
                {schoolName}
            </p>
            <p className="degree__place">{schoolLocation}</p>
        </li>
    );
}
