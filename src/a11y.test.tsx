import type { ReactElement } from "react";
import { axe } from "jest-axe";
import "@testing-library/jest-dom";
import { render } from "./test-utils";
import { Badge } from "./components/Badge";
import { Button } from "./components/Button";
import { Checkbox } from "./components/Checkbox";
import { DatePicker } from "./components/DatePicker";
import { Input } from "./components/Input";
import { Link } from "./components/Link";
import { Radio } from "./components/Radio";
import { Select } from "./components/Select";
import { Spinner } from "./components/Spinner";
import { Switch } from "./components/Switch";
import { Textarea } from "./components/Textarea";

const cases: { name: string; ui: ReactElement }[] = [
  { name: "Button", ui: <Button>Save</Button> },
  { name: "Badge", ui: <Badge>New</Badge> },
  { name: "Input", ui: <Input label="Email" /> },
  { name: "Textarea", ui: <Textarea label="Bio" /> },
  { name: "Checkbox", ui: <Checkbox label="Agree to terms" /> },
  { name: "Radio", ui: <Radio name="plan" value="pro" label="Pro plan" /> },
  { name: "Switch", ui: <Switch label="Notifications" /> },
  {
    name: "Select",
    ui: (
      <Select
        options={[
          { value: "a", label: "Alpha" },
          { value: "b", label: "Beta" },
        ]}
        aria-label="Pick one"
      />
    ),
  },
  { name: "Link", ui: <Link href="#docs">Docs</Link> },
  { name: "Spinner", ui: <Spinner aria-label="Loading" /> },
  {
    name: "DatePicker",
    ui: <DatePicker label="Date" value="" onChange={() => {}} />,
  },
];

describe("accessibility (axe)", () => {
  it.each(cases)("$name has no axe violations", async ({ ui }) => {
    const { container } = render(ui);
    const results = await axe(container);

    expect(results).toHaveNoViolations();
  });
});
