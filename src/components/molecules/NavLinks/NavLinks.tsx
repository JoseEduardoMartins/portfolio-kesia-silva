import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import nav from "@/data/nav";

const linkClass =
    "font-mono text-[0.78rem] uppercase tracking-[0.1em] text-muted transition-colors duration-200 ease-brand hover:text-coral";
const ctaClass =
    "font-mono text-[0.78rem] uppercase tracking-[0.1em] text-coral border border-coral rounded-full px-4 py-[0.4rem] transition-[background-color,color] duration-200 ease-brand hover:bg-coral hover:text-ink";

const NavLinks = () => {
    const { t } = useTranslation();
    const [open, setOpen] = useState(false);
    const sectionLinks = nav.filter((item) => !item.cta);
    const cta = nav.find((item) => item.cta);

    // Fecha o menu mobile com Escape.
    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(false);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open]);

    return (
        <nav
            className="flex items-center gap-[clamp(0.9rem,2vw,1.75rem)]"
            aria-label="Navegação principal"
        >
            {/* Links de seção — inline no desktop, recolhidos no menu mobile */}
            {sectionLinks.map((item) => (
                <a
                    key={item.href}
                    href={item.href}
                    className={`${linkClass} max-[720px]:hidden`}
                >
                    {t(item.labelKey)}
                </a>
            ))}

            {cta && (
                <a href={cta.href} className={ctaClass}>
                    {t(cta.labelKey)}
                </a>
            )}

            {/* Botão hambúrguer — somente no mobile */}
            <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-label={open ? "Fechar menu" : "Abrir menu"}
                aria-expanded={open}
                aria-controls="mobile-nav"
                className="hidden max-[720px]:inline-flex items-center justify-center -mr-1 h-10 w-10 text-paper transition-colors duration-200 ease-brand hover:text-coral"
            >
                <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    aria-hidden="true"
                >
                    {open ? (
                        <path d="M6 6l12 12M18 6L6 18" />
                    ) : (
                        <>
                            <path d="M3 7h18" />
                            <path d="M3 12h18" />
                            <path d="M3 17h18" />
                        </>
                    )}
                </svg>
            </button>

            {/* Painel mobile — abre abaixo do header em largura total */}
            {open && (
                <div
                    id="mobile-nav"
                    className="absolute left-0 right-0 top-full flex flex-col gap-1 border-b border-line px-[var(--gut)] py-3 min-[721px]:hidden"
                    style={{
                        background:
                            "color-mix(in srgb, var(--ink) 96%, transparent)",
                    }}
                >
                    {sectionLinks.map((item) => (
                        <a
                            key={item.href}
                            href={item.href}
                            onClick={() => setOpen(false)}
                            className="py-2 font-mono text-[0.82rem] uppercase tracking-[0.12em] text-muted transition-colors duration-200 ease-brand hover:text-coral"
                        >
                            {t(item.labelKey)}
                        </a>
                    ))}
                </div>
            )}
        </nav>
    );
};

export default NavLinks;
