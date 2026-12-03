import type { ReactNode } from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

// A barra usa Link do roteador; aqui ele vira uma âncora comum para o teste não
// precisar de um roteador montado.
vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, children }: { to: string; children: ReactNode }) => <a href={to}>{children}</a>,
}));

import { PromoBar, promoMessages } from "@/components/PromoBar";

const [first, second] = promoMessages;

describe("PromoBar (avisos de promoção no topo)", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("mostra o primeiro aviso e o selo de ofertas", () => {
    render(<PromoBar />);

    expect(screen.getByText(first?.text ?? "")).toBeInTheDocument();
    expect(screen.getByText("Ofertas")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: first?.text ?? "" })).toHaveAttribute(
      "href",
      "/products",
    );
  });

  it("troca de aviso sozinho depois de 3,5 segundos", () => {
    render(<PromoBar />);

    act(() => {
      vi.advanceTimersByTime(3500);
    });

    expect(screen.getByText(second?.text ?? "")).toBeInTheDocument();
    expect(screen.queryByText(first?.text ?? "")).not.toBeInTheDocument();
  });

  it("para de mostrar os avisos quando o botão fechar é clicado", () => {
    render(<PromoBar />);

    fireEvent.click(screen.getByRole("button", { name: "Fechar avisos de promoção" }));

    expect(screen.queryByText(first?.text ?? "")).not.toBeInTheDocument();
    expect(screen.queryByText("Ofertas")).not.toBeInTheDocument();
  });

  it("escolhe outro aviso ao clicar nos pontinhos", () => {
    render(<PromoBar />);

    fireEvent.click(
      screen.getByRole("button", { name: `Ver a promoção: ${second?.text ?? ""}` }),
    );

    expect(screen.getByText(second?.text ?? "")).toBeInTheDocument();
  });
});
