import CoreConcept from "../../CoreConcept/CoreConcept.jsx";
import { CORE_CONCEPTS } from "../../../data.js";

export default function CoreConceptsArea() {
    return (
        <section id="core-concepts">
            <h2>Core Concepts</h2>
            <ul>
                {CORE_CONCEPTS.map((conceptItem, index) => <CoreConcept key={index} {...conceptItem} />)}
            </ul>
        </section>
    );

}