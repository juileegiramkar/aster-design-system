import type { Meta, StoryObj } from "@storybook/react-vite";
import type { Guidance } from "../../.storybook/guidance.tsx";
import { TextField } from "./text-field.tsx";

const meta = {
  title: "Forms/TextField",
  component: TextField,
  args: { label: "Email", type: "email", autoComplete: "email" },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 360 }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    guidance: {
      use: [
        "Ask for one short piece of text.",
        "Say what format you need in `hint`, before people type.",
        "Write errors as instructions: “Enter a 5-digit ZIP code”, not “Invalid ZIP”.",
      ],
      avoid: [
        "Placeholders. They vanish when typing starts, so the component does not accept one.",
        "Marking required fields. Most are; mark the optional ones with `required={false}`.",
      ],
      accessibility: [
        "Label, hint and error are tied to the input, so all three are read when it gets focus (1.3.1, 3.3.2).",
        "Errors have an icon and text, not only a red border (1.4.1).",
        "Set `autoComplete` for anything about the person (1.3.5).",
      ],
    } satisfies Guidance,
  },
} satisfies Meta<typeof TextField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithHint: Story = { args: { hint: "We send your order confirmation here." } };
export const Optional: Story = {
  args: { label: "Apartment, suite", type: "text", autoComplete: "address-line2", required: false },
};
export const WithError: Story = {
  args: { defaultValue: "ada@", error: "Enter an email address like name@example.com" },
};
