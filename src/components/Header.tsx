import { getTranslations } from "next-intl/server";
import { AccountButton, AccountMenuLinks } from "@/components/account/AccountButton";
import { CartLink } from "@/components/CartLink";
import { CurrencySwitcher } from "@/components/currency/CurrencySwitcher";
import { MobileMenu } from "@/components/MobileMenu";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { NavLinks } from "@/components/NavLinks";
import { Wordmark } from "@/components/Wordmark";
import { isCartEnabled } from "@/lib/pricing";
import { getSiteSettings } from "@/lib/settings";

export async function Header() {
  const [t, settings] = await Promise.all([
    getTranslations("Header"),
    getSiteSettings(),
  ]);
  const showCart = isCartEnabled(settings);

  return (
    <header className="theme-light label-caps sticky top-0 z-30 border-b border-line bg-paper text-ink">
      <div className="site-container flex items-center justify-between gap-6 py-2 md:py-4 lg:py-5">
        <Wordmark />

        <div className="flex items-center gap-2 md:gap-8">
          <nav aria-label={t("mainNavLabel")} className="hidden md:block">
            <NavLinks />
          </nav>
          <div className="hidden lg:flex">
            <CurrencySwitcher />
          </div>
          {showCart && <CartLink />}
          <div className="hidden md:block">
            <AccountButton />
          </div>
          {/* Far right, after Login / My account. */}
          <div className="hidden lg:flex">
            <ThemeToggle siteTheme={settings.theme} />
          </div>
          <MobileMenu openLabel={t("openMenu")} closeLabel={t("closeMenu")}>
            <nav aria-label={t("mainNavLabel")}>
              <NavLinks orientation="vertical" />
            </nav>
            <div className="flex flex-wrap items-center gap-x-8">
              <CurrencySwitcher />
              <ThemeToggle siteTheme={settings.theme} />
            </div>
            <AccountMenuLinks />
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}
