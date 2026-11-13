import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import Home from "./page";

test("home page renders a main landmark", () => {
  render(<Home />);
  expect(screen.getByRole("main")).toBeDefined();
});
