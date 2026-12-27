import type { Meta, StoryObj } from "@storybook/react-vite";
import type { Guidance } from "../../.storybook/guidance.tsx";
import { ErrorSummary } from "./error-summary.tsx";
import { TextField } from "./text-field.tsx";

const errors = [
  { fieldId: "summary-email", message: "Enter an email address like name@example.com" },
  { fieldId: "summary-zip", message: "Enter a 5-digit ZIP code" },
];

const meta = {
  title: "Forms/ErrorSummary",
  component: ErrorSummary,
  args: { errors },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 480, display: "grid", gap: 16 }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    guidance: {
      use: [
        "List what is wrong at the top of a form after a failed submit, and move focus to it.",
        "Use the same words as the message on the field.",
        "Show problems without a field, such as a declined card.",
      ],
      avoid: [
        "Showing it before the first submit.",
        "Using it for forms with one field. The message on the field is enough.",
      ],
      accessibility: [
        "Each message links to its field and moves focus there (3.3.1).",
        "It has a name and can take focus, so screen readers read it as soon as it appears.",
      ],
    } satisfies Guidance,
  },
} satisfies Meta<typeof ErrorSummary>;
export default meta;
type Story = StoryObj<typeof meta>;

export const LinkedToFields: Story = {
  render: (args) => (
    <>
      <ErrorSummary {...args} />
      <TextField
        id="summary-email"
        label="Email"
        type="email"
        autoComplete="email"
        error={errors[0]?.message}
      />
      <TextField id="summary-zip" label="ZIP code" autoComplete="postal-code" error={errors[1]?.message} />
    </>
  ),
};

export const WholeForm: Story = {
  args: { errors: [{ message: "Your card was declined. Nothing was charged. Try another card." }] },
};
