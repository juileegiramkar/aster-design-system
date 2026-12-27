import type { Meta, StoryObj } from "@storybook/react-vite";
import type { Guidance } from "../../.storybook/guidance.tsx";
import { FormSection } from "./form-section.tsx";
import { TextField } from "./text-field.tsx";

const meta = {
  title: "Forms/FormSection",
  component: FormSection,
  args: {
    title: "Contact",
    children: (
      <>
        <TextField label="Full name" autoComplete="name" />
        <TextField label="Email" type="email" autoComplete="email" />
      </>
    ),
  },
  argTypes: { children: { control: false } },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 480 }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    guidance: {
      use: ["Group fields that answer one question: who, where to, how to pay."],
      avoid: ["A section around a single RadioGroup. It already has a title.", "Sections inside sections."],
      accessibility: [
        "The title is read before the first field, so “Street address” is clearly shipping or billing (1.3.1).",
      ],
    } satisfies Guidance,
  },
} satisfies Meta<typeof FormSection>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
