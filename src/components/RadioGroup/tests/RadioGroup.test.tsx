import { useState } from "react";
import { render, screen, fireEvent } from "../../../test-utils";
import "@testing-library/jest-dom";
import { RadioGroup } from "../RadioGroup";
import { Radio } from "../../Radio";

describe("RadioGroup", () => {
  it("renders a labelled radiogroup", () => {
    render(
      <RadioGroup label="Plan" defaultValue="free">
        <Radio value="free" label="Free" />
        <Radio value="pro" label="Pro" />
      </RadioGroup>,
    );

    expect(
      screen.getByRole("radiogroup", { name: "Plan" }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Free")).toBeChecked();
    expect(screen.getByLabelText("Pro")).not.toBeChecked();
  });

  it("selects on click and gives every radio the same name", () => {
    render(
      <RadioGroup name="plan" defaultValue="free">
        <Radio value="free" label="Free" />
        <Radio value="pro" label="Pro" />
      </RadioGroup>,
    );

    fireEvent.click(screen.getByLabelText("Pro"));

    expect(screen.getByLabelText("Pro")).toBeChecked();
    expect(screen.getByLabelText("Free")).not.toBeChecked();
    expect(screen.getByLabelText("Free")).toHaveAttribute("name", "plan");
    expect(screen.getByLabelText("Pro")).toHaveAttribute("name", "plan");
  });

  it("calls onChange with the selected value", () => {
    const onChange = jest.fn();

    render(
      <RadioGroup onChange={onChange}>
        <Radio value="a" label="A" />
        <Radio value="b" label="B" />
      </RadioGroup>,
    );

    fireEvent.click(screen.getByLabelText("B"));

    expect(onChange).toHaveBeenCalledWith("b");
  });

  it("works as a controlled group", () => {
    function Controlled() {
      const [value, setValue] = useState("a");

      return (
        <RadioGroup value={value} onChange={setValue}>
          <Radio value="a" label="A" />
          <Radio value="b" label="B" />
        </RadioGroup>
      );
    }

    render(<Controlled />);

    expect(screen.getByLabelText("A")).toBeChecked();

    fireEvent.click(screen.getByLabelText("B"));

    expect(screen.getByLabelText("B")).toBeChecked();
  });

  it("disables every radio when the group is disabled", () => {
    render(
      <RadioGroup disabled defaultValue="a">
        <Radio value="a" label="A" />
        <Radio value="b" label="B" />
      </RadioGroup>,
    );

    expect(screen.getByLabelText("A")).toBeDisabled();
    expect(screen.getByLabelText("B")).toBeDisabled();
  });
});
