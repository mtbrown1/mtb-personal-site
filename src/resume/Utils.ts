import moment from "moment";
import css from "../assets/logos/css.svg";
import d3 from "../assets/logos/d3.svg";
import elasticsearch from "../assets/logos/elasticsearch.svg";
import git from "../assets/logos/git.svg";
import github from "../assets/logos/github.svg";
import grimdark from "../assets/logos/grimdark.webp";
import html from "../assets/logos/html.svg";
import java from "../assets/logos/java.svg";
import javascript from "../assets/logos/javascript.svg";
import johnshopkinsuniversity from "../assets/logos/johnshopkinsuniversity.svg";
import jquery from "../assets/logos/jquery.svg";
import jsx from "../assets/logos/jsx.svg";
import kafka from "../assets/logos/kafka.svg";
import kbsolutionsllc from "../assets/logos/kbsolutionsllc.png";
import kibana from "../assets/logos/kibana.svg";
import l3harris from "../assets/logos/l3harris.svg";
import linkedin from "../assets/logos/linkedin.svg";
import microsoft from "../assets/logos/microsoft.svg";
import microsoftazure from "../assets/logos/microsoftazure.svg";
import nodejs from "../assets/logos/nodejs.svg";
import northropgrumman from "../assets/logos/northropgrumman.svg";
import python from "../assets/logos/python.svg";
import react from "../assets/logos/react.svg";
import ros2 from "../assets/logos/ros2.png";
import typescript from "../assets/logos/typescript.svg";
import universityofmaryland from "../assets/logos/universityofmaryland.svg";
import universityofmarylandcattlab from "../assets/logos/universityofmarylandcattlab.svg";
import mtbcanoeing from "../assets/mtbcanoeing.jpg";
import mtbicon from "../assets/mtbicon.svg";
import mtbiconsmall from "../assets/mtbiconsmall.svg";

const images: { [key: string]: any } = {
    mtbicon,
    mtbiconsmall,
    mtbcanoeing,
    typescript,
    javascript,
    css,
    html,
    jsx,
    python,
    java,
    react,
    nodejs,
    git,
    d3,
    jquery,
    ros2,
    microsoftazure,
    elasticsearch,
    kibana,
    kafka,
    kbsolutionsllc,
    l3harris,
    microsoft,
    northropgrumman,
    universityofmarylandcattlab,
    johnshopkinsuniversity,
    universityofmaryland,
    linkedin,
    github,
    grimdark,
}

export function getImage(imagename: string): any {
    return images[imagename];
};

export function getImageFor(item: string): any {
    return images[item.toLowerCase().replace(/[^a-z0-9]/g, "")]
}

export function slugify(text: string): string {
    return text.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/** Years of experience, counted from the first role in April 2010. */
export function getYearsExperience(): number {
    return Math.round(moment().diff(moment('2010-04-05'), 'year', true));
}
