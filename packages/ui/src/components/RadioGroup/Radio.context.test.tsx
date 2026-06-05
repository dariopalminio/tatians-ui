/**
 * Tests for Radio's integration with RadioGroupContext.
 * These tests verify the spec: "Radio MODIFIED Requirements"
 */
import { describe, it, expect, vi } from "vitest";
import { render, screen, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { RadioGroup } from "./RadioGroup";
import { Radio } from "../Radio/Radio";

describe("Radio inside RadioGroup (context integration)", () => {
  it("is selected when its value matches group value", () => {
    render(
      <RadioGroup value="a">
        <Radio value="a">A</Radio>
        <Radio value="b">B</Radio>
      </RadioGroup>
    );
    const [a, b] = screen.getAllByRole("radio");
    expect(a).toBeChecked();
    expect(b).not.toBeChecked();
  });

  it("notifies RadioGroup onChange when clicked", async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();
    render(
      <RadioGroup onChange={onChange}>
        <Radio value="x">X</Radio>
        <Radio value="y">Y</Radio>
      </RadioGroup>
    );
    await act(async () => { await user.click(screen.getAllByRole("radio")[1]); });
    expect(onChange).toHaveBeenCalledWith("y");
  });

  it("local isDisabled={false} overrides group isDisabled={true}", () => {
    render(
      <RadioGroup isDisabled>
        <Radio value="a">A</Radio>
        <Radio value="b" isDisabled={false}>B</Radio>
      </RadioGroup>
    );
    const [a, b] = screen.getAllByRole("radio");
    expect(a).toBeDisabled();
    expect(b).not.toBeDisabled();
  });

  it("standalone Radio still works without RadioGroup (retrocompatibility)", async () => {
    const onValueChange = vi.fn();
    const user = userEvent.setup();
    render(
      <Radio value="standalone" onValueChange={onValueChange}>
        Standalone
      </Radio>
    );
    await act(async () => { await user.click(screen.getByRole("radio")); });
    expect(onValueChange).toHaveBeenCalledWith(true);
  });

  it("inherits name from RadioGroup context", () => {
    render(
      <RadioGroup name="plan">
        <Radio value="a">A</Radio>
      </RadioGroup>
    );
    expect(screen.getByRole("radio")).toHaveAttribute("name", "plan");
  });

  it("local name overrides group name", () => {
    render(
      <RadioGroup name="group-name">
        <Radio value="a" name="local-name">A</Radio>
      </RadioGroup>
    );
    expect(screen.getByRole("radio")).toHaveAttribute("name", "local-name");
  });
});
