import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { LumiAnswerText, LumiChatbotPet } from "./lumi-chatbot-pet";

vi.mock("@lottiefiles/dotlottie-web", () => ({
  DotLottie: class {
    addEventListener() {}
    destroy() {}
  },
}));

afterEach(() => {
  cleanup();
});

describe("LumiChatbotPet", () => {
  it("opens and closes the isolated Lumi panel", () => {
    render(<LumiChatbotPet />);

    expect(screen.getByText("Ask Lumi")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Open Lumi chat" }));

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText("Hi, I'm Lumi.")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Close Lumi chat" }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Open Lumi chat" }),
    ).toHaveFocus();
  });

  it("closes the panel when Escape is pressed", () => {
    render(<LumiChatbotPet />);

    fireEvent.click(screen.getByRole("button", { name: "Open Lumi chat" }));
    fireEvent.keyDown(window, { key: "Escape" });

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("renders Lumi contact details as safe clickable links", () => {
    render(
      <p>
        <LumiAnswerText>
          {
            "Portfolio: https://mesbahghalib.me\nPhone: +8801717136140\nEmail: mesbah.ghalib@gmail.com\nGeneral: /contact."
          }
        </LumiAnswerText>
      </p>,
    );

    expect(
      screen.getByRole("link", { name: "https://mesbahghalib.me" }),
    ).toHaveAttribute("href", "https://mesbahghalib.me");
    expect(
      screen.getByRole("link", { name: "+8801717136140" }),
    ).toHaveAttribute("href", "tel:+8801717136140");
    expect(
      screen.getByRole("link", { name: "mesbah.ghalib@gmail.com" }),
    ).toHaveAttribute("href", "mailto:mesbah.ghalib@gmail.com");
    expect(screen.getByRole("link", { name: "/contact" })).toHaveAttribute(
      "href",
      "/contact",
    );
  });
});
