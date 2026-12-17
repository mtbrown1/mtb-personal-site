import { JSX } from 'react';
import experience from '../data/experience.json';
import { ChevronDownIcon } from './Icons';
import { getImageFor, slugify } from './Utils';

export interface Employer {
    employerName: string;
    employerStartMonth: string;
    employerStartYear: string;
    employerEndMonth: string;
    employerEndYear: string;
    employerLocation: string;
    roles: Role[];
}

interface Role {
    roleName: string;
    roleProject: string;
    roleStartMonth: string;
    roleStartYear: string;
    roleEndMonth: string;
    roleEndYear: string;
    roleBullets: string[];
}

export const employers = experience as Employer[];

export function employmentYears(employer: Employer): string {
    return `${employer.employerStartYear} to ${employer.employerEndYear || "now"}`;
}

/** Experience: one row per employer, most recent first, each opening onto its roles. */
export function Experience(): JSX.Element {
    return (
        <section id="experience" className="section" aria-labelledby="experience-head">
            <div className="container">
                <div className="section-head opens">
                    <h2 id="experience-head">Experience</h2>
                </div>
                <div className="career">
                    {employers.map(employer =>
                        <Employer key={employer.employerName} {...employer} />
                    )}
                </div>
            </div>
        </section>
    );
}

function Employer(params: Employer): JSX.Element {
    const {
        employerName,
        employerStartMonth,
        employerStartYear,
        employerEndMonth,
        employerEndYear,
        employerLocation,
        roles,
    } = params;
    let endmonth = employerEndMonth + " " + employerEndYear
    if (employerEndMonth == "" && employerEndYear == "") {
        endmonth = "Present"
    }
    return (
        <details id={`exp-${slugify(employerName)}`} className="career__item">
            <summary className="career__row">
                <span className="career__years num">{employmentYears(params)}</span>
                <h3 className="career__name">{employerName}</h3>
                <span className="career__role">{roles[0].roleName}</span>
                <span className="career__place">{employerLocation.trim()}</span>
                <ChevronDownIcon className="career__chevron" />
            </summary>
            <div className="career__body">
                <img
                    className="career__logo"
                    src={getImageFor(employerName)}
                    alt={`${employerName} logo`}
                    width="64"
                    height="64"
                    loading="lazy"
                />
                <div className="career__roles">
                    <p className="career__dates">{employerStartMonth} {employerStartYear} to {endmonth}</p>
                    {roles.map(role => <Role key={`${role.roleName}-${role.roleStartYear}`} {...role} showDate={roles.length > 1} />)}
                </div>
            </div>
        </details>
    );
}

function Role(params: Role & { showDate: boolean }): JSX.Element {
    const {
        roleName,
        roleProject,
        roleStartMonth,
        roleStartYear,
        roleEndMonth,
        roleEndYear,
        roleBullets,
        showDate
    } = params
    return (
        <div className="role">
            <div className="role__meta">
                <h4 className={showDate ? undefined : "visually-hidden"}>{roleName}</h4>
                {roleProject && <p className="role__project">{roleProject}</p>}
                {showDate && <p className="role__dates">{roleStartMonth} {roleStartYear} to {roleEndMonth} {roleEndYear}</p>}
            </div>
            <ul className="role__bullets">
                {roleBullets.map(bullet => <li key={bullet}>{bullet.trim()}</li>)}
            </ul>
        </div>
    );
}
