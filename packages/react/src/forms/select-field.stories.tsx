import type { Meta, StoryObj } from "@storybook/react-vite";
import type { Guidance } from "../../.storybook/guidance.tsx";
import { SelectField } from "./select-field.tsx";

const meta = {
  title: "Forms/SelectField",
  component: SelectField,
  args: {
    label: "State",
    prompt: "Select a state",
    options: [
      { value: "CA", label: "California" },
      { value: "OR", label: "Oregon" },
      { value: "WA", label: "Washington" },
    ],
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 360 }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    guidance: {
      use: ["Choose from a known list of more than five options, such as states."],
      avoid: [
        "Five options or fewer. RadioGroup shows them all at once.",
        "Choosing by default for people. Use `prompt` unless one answer is right for nearly everyone.",
      ],
      accessibility: [
        "The browser's own picker, so it works with every keyboard, screen reader and phone.",
        "Pass `autoComplete` for addresses (1.3.5).",
      ],
    } satisfies Guidance,
  },
} satisfies Meta<typeof SelectField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithError: Story = { args: { error: "Select the shipping state" } };
