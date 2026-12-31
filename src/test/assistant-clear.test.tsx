import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Route } from "@/routes/assistant";

const originalScroll = Object.getOwnPropertyDescriptor(Element.prototype, "scrollIntoView");

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  if (originalScroll) Object.defineProperty(Element.prototype, "scrollIntoView", originalScroll);
  else Reflect.deleteProperty(Element.prototype, "scrollIntoView");
});

describe("effacement de la conversation", () => {
  it("annule une réponse en préparation et permet un nouveau message", () => {
    vi.useFakeTimers();
    // jsdom does not implement scrolling; it is unrelated to clearing messages.
    Object.defineProperty(Element.prototype, "scrollIntoView", { configurable: true, value: vi.fn() });
    const Assistant = Route.options.component;
    if (!Assistant) throw new Error("Assistant component missing");
    render(<Assistant />);

    fireEvent.change(screen.getByRole("textbox", { name: "Votre message" }), { target: { value: "Qui va gagner ?" } });
    fireEvent.click(screen.getByRole("button", { name: "Envoyer" }));
    expect(screen.getByRole("button", { name: "Envoyer" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Effacer" }));
    fireEvent.change(screen.getByRole("textbox", { name: "Votre message" }), { target: { value: "Bonjour" } });
    expect(screen.getByRole("button", { name: "Envoyer" })).toBeEnabled();
    act(() => vi.advanceTimersByTime(600));
    expect(screen.queryByText(/Je ne fais pas de vrais pronostics/)).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Envoyer" }));
    act(() => vi.advanceTimersByTime(600));
    expect(screen.getByText(/Bonjour ! Je suis l'assistant de démonstration SportMind/)).toBeInTheDocument();
  });
});