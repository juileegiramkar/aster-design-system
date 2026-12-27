import { Controls, Description, Primary, Stories, Title, useOf } from "@storybook/addon-docs/blocks";

/** What every component has to document. `npm test` fails when a part is missing. */
export type Guidance = {
  use: string[];
  avoid: string[];
  accessibility: string[];
};

/** Shows `code` in backticks the way Markdown does. */
const withCode = (text: string) =>
  text.split("`").map((part, index) => (index % 2 ? <code key={index}>{part}</code> : part));

function Section({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>{withCode(item)}</li>
        ))}
      </ul>
    </section>
  );
}

export function GuidancePage() {
  const { preparedMeta } = useOf("meta", ["meta"]);
  const guidance = preparedMeta.parameters.guidance as Guidance;

  return (
    <>
      <Title />
      <Description />
      <Primary />
      <Section title="Use it to" items={guidance.use} />
      <Section title="Avoid" items={guidance.avoid} />
      <Section title="Accessibility" items={guidance.accessibility} />
      <h3>Props</h3>
      <Controls />
      <Stories title="Examples" includePrimary={false} />
    </>
  );
}
