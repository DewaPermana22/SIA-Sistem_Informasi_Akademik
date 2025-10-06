import {
  Navbar as HeroUINavbar,
  NavbarContent,
  NavbarMenu,
  NavbarMenuToggle,
  NavbarBrand,
  NavbarItem,
  NavbarMenuItem,
} from "@heroui/navbar";
import { Link } from "@heroui/link";
import NextLink from "next/link";
import { siteConfig } from "@/config/site";
import BrandLogo from "../atoms/navbar/brand-logo";

export const Navbar = () => {

  return (
    <HeroUINavbar className="z-[1000] flex justify-between items-center bg-white/80 backdrop-blur-xl border-b border-white/20 shadow-lg shadow-indigo-100/20 p-5 fixed w-full top-0 left-0 right-0 transition-all duration-500 ease-out" maxWidth="xl" position="sticky">
      <NavbarContent className="basis-1/5 sm:basis-full" justify="start">
        <NavbarBrand as="li" className="gap-3 max-w-fit">
          <NextLink className="flex justify-start items-center gap-1" href="/">
            <BrandLogo />
            <div className="flex flex-col justify-start ml-2">
              <p className="lg:text-base font-bold text-[var(--blue)] text-sm drop-shadow-lg"> Rekayasa Perangkat Lunak.</p>
              <span className="text-[10px] text-gray-500 lg:text-xs">SMKN 8 JEMBER</span>
            </div>
          </NextLink>
        </NavbarBrand>

      </NavbarContent>

      <NavbarContent className="hidden sm:flex gap-3" justify="center">
        <ul className="hidden lg:flex gap-4 justify-start ml-2">
          {siteConfig.navItems.map((item) => (
            <NavbarItem key={item.href}>
              <NextLink
                className="font-eudo-bold text-gray-600 hover:text-indigo-700 text-[18px] transition-all duration-300 ease-out hover:drop-shadow-sm relative group"
                href={item.href}
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 group-hover:w-full transition-all duration-300 ease-out rounded-full"></span>
              </NextLink>
            </NavbarItem>
          ))}
        </ul>
      </NavbarContent>

      <NavbarContent className="sm:hidden basis-1 pl-4" justify="end">
        <NavbarMenuToggle />
      </NavbarContent>

      <NavbarMenu>
        <div className="mx-4 mt-2 flex flex-col gap-2">
          {siteConfig.navItems.map((item, index) => (
            <NavbarMenuItem key={`${item}-${index}`}>
              <Link
                color={
                  index === 2
                    ? "primary"
                    : index === siteConfig.navMenuItems.length - 1
                      ? "danger"
                      : "foreground"
                }
                href="#"
                size="lg"
              >
                {item.label}
              </Link>
            </NavbarMenuItem>
          ))}
        </div>
      </NavbarMenu>
    </HeroUINavbar>
  );
};
