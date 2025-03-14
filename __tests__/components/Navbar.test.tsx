/* eslint-disable @typescript-eslint/no-empty-function */
import "@testing-library/jest-dom";
import React from "react";
import { BrowserRouter } from "react-router-dom";
import { render, screen } from "@testing-library/react";
import { Navbar } from "../../src/components/Navbar";

describe("Navbar", () => {
  it("should contain logo anf app title of type h1", () => {
    render(
      <BrowserRouter>
        <Navbar openMenu={() => {}} />
      </BrowserRouter>
    );

    const logo = screen.getByRole("img", { name: "Logo" });
    expect(logo).toBeInTheDocument();

    const h1 = screen.getByRole("heading", { name: "Cat Lover" });

    expect(h1).toBeInTheDocument();

    expect(h1).toHaveProperty("tagName", "H1");
  });
});
