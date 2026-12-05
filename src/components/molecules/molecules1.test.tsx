import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@/i18n";
import NavLinks from "./NavLinks";

test("NavLinks renderiza o CTA de contato", () => {
    render(<NavLinks />);
    expect(screen.getByRole("link", { name: "Contato" })).toHaveAttribute(
        "href",
        "#contato"
    );
});

test("o botão mobile abre e fecha o menu de seções", async () => {
    const user = userEvent.setup();
    const { container } = render(<NavLinks />);

    const toggle = screen.getByRole("button", { name: "Abrir menu" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(container.querySelector("#mobile-nav")).toBeNull();

    await user.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    const panel = container.querySelector("#mobile-nav");
    expect(panel).toBeInTheDocument();
    expect(panel?.querySelector('a[href="#trajetoria"]')).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(container.querySelector("#mobile-nav")).toBeNull();
});
