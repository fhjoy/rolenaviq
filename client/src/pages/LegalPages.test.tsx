import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithProviders } from "@/test/render";
import { DatenschutzPage, ImpressumPage } from "./LegalPages";

describe("RoleNaviq legal pages", () => {
  it("shows the Impressum in German and provides an English translation", () => {
    renderWithProviders(<ImpressumPage />);

    expect(screen.getByRole("heading", { name: "Impressum" })).toBeInTheDocument();
    const providerSection = screen
      .getByRole("heading", { name: "Diensteanbieter" })
      .closest("section");

    expect(providerSection).not.toBeNull();
    expect(providerSection).toHaveTextContent("Md Faisal Hossain");
    expect(providerSection).toHaveTextContent("Okenstr. 70");
    expect(providerSection).toHaveTextContent("77652 Offenburg");

    const emailLinks = screen.getAllByRole("link", { name: "faisalh.iu@gmail.com" });
    expect(emailLinks).toHaveLength(2);
    expect(emailLinks.every((link) => link.getAttribute("href") === "mailto:faisalh.iu@gmail.com")).toBe(true);
    expect(screen.getByText("English version")).toBeInTheDocument();
  });

  it("documents account data, Google sign-in, cookies, retention and data subject rights", () => {
    renderWithProviders(<DatenschutzPage />);

    expect(screen.getByRole("heading", { name: "Datenschutzerklärung" })).toBeInTheDocument();
    expect(screen.getAllByText(/Google OpenID Connect/)).toHaveLength(2);
    expect(screen.getAllByText(/HttpOnly/).length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText(/Demo-Arbeitsbereiche laufen nach sieben Tagen ab/)).toBeInTheDocument();
    expect(screen.getByText(/Art\. 77 DSGVO/)).toBeInTheDocument();
    expect(screen.getByText("English version")).toBeInTheDocument();
  });
});
