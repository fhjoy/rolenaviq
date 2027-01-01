import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithProviders } from "@/test/render";
import { DatenschutzPage, ImpressumPage } from "./LegalPages";

describe("RoleNaviq legal pages", () => {
  it("shows the Impressum in German and provides an English translation", () => {
    renderWithProviders(<ImpressumPage />);

    expect(screen.getByRole("heading", { name: "Impressum" })).toBeInTheDocument();
    expect(screen.getByText("Md Faisal Hossain")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "faisalh.iu@gmail.com" })).toHaveAttribute(
      "href",
      "mailto:faisalh.iu@gmail.com",
    );
    expect(screen.getByText("English version")).toBeInTheDocument();
    expect(screen.getByText("[Straße und Hausnummer ergänzen]")).toBeInTheDocument();
  });

  it("documents account data, Google sign-in, cookies, retention and data subject rights", () => {
    renderWithProviders(<DatenschutzPage />);

    expect(screen.getByRole("heading", { name: "Datenschutzerklärung" })).toBeInTheDocument();
    expect(screen.getByText(/Google OpenID Connect/)).toBeInTheDocument();
    expect(screen.getByText(/HttpOnly/)).toBeInTheDocument();
    expect(screen.getByText(/Demo-Arbeitsbereiche laufen nach sieben Tagen ab/)).toBeInTheDocument();
    expect(screen.getByText(/Art\. 77 DSGVO/)).toBeInTheDocument();
    expect(screen.getByText("English version")).toBeInTheDocument();
  });
});
