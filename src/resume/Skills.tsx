import { JSX, useEffect, useRef, useState } from "react";
import skillData from '../data/skills.json';
import { SkillsBubbles } from "./SkillsBubbles";
import { getImageFor } from "./Utils";

interface Skill {
    name: string,
    yearStarted: number,
}

export interface SkillGroup {
    [key: string]: Skill[]
}

const skills: { [key: string]: SkillGroup } = skillData;

export function Skills(): JSX.Element {
    const [bubbleMode, setBubbleMode] = useState(false)

    const containerRef = useRef<HTMLDivElement>(null);
    const [width, setWidth] = useState<number>(0);
    useEffect(() => {
        const element = containerRef.current;
        if (!element) return;

        // Set initial width
        setWidth(element.getBoundingClientRect().width);

        // Observe changes to the container size
        const observer = new ResizeObserver((entries) => {
            for (const entry of entries) {
                setWidth(entry.contentRect.width);
            }
        });

        observer.observe(element);

        // Cleanup observer on unmount
        return () => observer.disconnect();
    }, []);

    return (
        <section id="skills" className="section" aria-labelledby="skills-head">
            <div className="container">
                <div className="section-head section-head--split opens">
                    <h2 id="skills-head">Skills by year started</h2>
                    <fieldset className="seg skills__view">
                        <legend className="visually-hidden">Show skills as</legend>
                        <input type="radio" name="skill-view" id="skill-view-list" checked={!bubbleMode} onChange={() => setBubbleMode(!bubbleMode)} />
                        <label htmlFor="skill-view-list">List</label>
                        <input type="radio" name="skill-view" id="skill-view-bubbles" checked={bubbleMode} onChange={() => setBubbleMode(!bubbleMode)} />
                        <label htmlFor="skill-view-bubbles">Bubbles</label>
                    </fieldset>
                </div>
                <div ref={containerRef}>
                    {bubbleMode ?
                        <div className="bubbles">
                            <SkillsBubbles skilldata={skillData} width={width} />
                        </div>
                        :
                        <div className="skillcats">
                            {Object.keys(skills).map(category =>
                                <SkillCategory key={category} name={category} skillGroups={skills[category]} />
                            )}
                        </div>
                    }
                </div>
            </div>
        </section>
    );
}

function SkillCategory(props: { name: string; skillGroups: SkillGroup }): JSX.Element {
    const { name, skillGroups } = props;
    return (
        <div className="skillcat">
            <h3>{`${name} skills`}</h3>
            {Object.keys(skillGroups).map(group => (
                <SkillGroup key={group} name={group} skills={skillGroups[group]} />
            ))}
        </div>
    );
}

function SkillGroup(props: { name: string; skills: Skill[] }): JSX.Element {
    const { name, skills } = props;
    return (
        <div className="skillrow">
            <h4>{name}</h4>
            <ul className="skillitems">
                {skills.map(skill => <SkillCard key={skill.name} skill={skill} />)}
            </ul>
        </div>
    );
}

function SkillCard(props: { skill: Skill }): JSX.Element {
    const { skill } = props;
    const logo = getImageFor(skill.name);
    return (
        <li>
            {logo &&
                <img
                    src={logo}
                    alt={`${skill.name} logo`}
                    width="36"
                    height="36"
                    loading="lazy"
                />
            }
            <span className="skill__name">{skill.name}</span>
            <small>since {skill.yearStarted}</small>
        </li>
    );
}
