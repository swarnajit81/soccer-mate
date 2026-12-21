import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "react-redux";
import { createAppStore } from "@/store";
import { LandingPage } from "./LandingPage";

function renderPage() {
  return render(
    <Provider store={createAppStore()}>
      <LandingPage />
    </Provider>,
  );
}

describe("LandingPage", () => {
  it("shows the headline and every section", () => {
    renderPage();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/right boots/i);
    expect(screen.getByRole("heading", { name: /three steps/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /pitch decides/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /every role/i })).toBeInTheDocument();
    expect(screen.getByText("Hard ground")).toBeInTheDocument();
  });

  it("rejects a bad email, then accepts a good one", async () => {
    const user = userEvent.setup();
    renderPage();
    const input = screen.getByLabelText(/email address/i);
    const submit = screen.getByRole("button", { name: /get early access/i });

    await user.type(input, "not-an-email");
    await user.click(submit);
    expect(screen.getByRole("alert")).toHaveTextContent(/doesn.t look right/i);

    await user.clear(input);
    await user.type(input, "Player@Club.in");
    await user.click(submit);
    expect(screen.getByRole("status")).toHaveTextContent("player@club.in");
  });
});
