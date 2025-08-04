import { useState } from "react";
import { EXAMPLES } from "../../../data.js";
import Section from "../../Layout/Section/Section.jsx";
import Tabs from "../../Layout/Tabs/Tabs.jsx";
import TabButton from "../../TabButton/TabButton.jsx";

const tabButtonLabels = ['Components', 'JSX', 'Props', 'State'];
export default function CoreConceptsArea() {

    const [selectedTopic, setSelectedTopic] = useState();
    let keySelectedTopic = selectedTopic ? selectedTopic.toLowerCase() : null;

    function handleSelect(selectedButton) {
        setSelectedTopic(selectedButton);
    }

    return (
        <Section id="examples" title="Examples">
            <Tabs
                buttons={
                    <>
                        {tabButtonLabels.map((label, index) => (<TabButton isSelected={selectedTopic === label} onClick={() => handleSelect(label)} key={index}>{label}</TabButton>))}
                    </>
                }>
                {!selectedTopic
                    ? (<p>Please select a topic.</p>)
                    : (
                        <div id="tab-content">
                            <h3>{EXAMPLES[keySelectedTopic].title}</h3>
                            <p>{EXAMPLES[keySelectedTopic].description}</p>
                            <pre>
                                <code>
                                    {EXAMPLES[keySelectedTopic].code}
                                </code>
                            </pre>
                        </div>
                    )}
            </Tabs>
        </Section>
    );
}