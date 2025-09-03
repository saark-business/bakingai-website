"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, ChevronDown, Cable, CircleFadingArrowUp } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  Zap,
  Database,
  Layout,
  Palette,
  MessageSquare,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
const navLinks = [
  {
    title: "Solutions",
    sublinks: [
      {
        name: "AI Content Creation",
        href: "/solutions/ai-content-creation",
      },
      {
        name: "AI Marketing",
        href: "/solutions/ai-marketing-services",
      },
      {
        name: "Generative AI Strategy",
        href: "/solutions/generative-ai",
      },
      {
        name: "Search Experience Optimization (SXO)",
        href: "/solutions/sxo",
      },
      {
        name: "Product Development",
        href: "/solutions/product-development",
      },
      {
        name: "Product Optimization",
        href: "/solutions/product-optimisations",
      },
    ],
  },
  {
    title: "Explore",
    sublinks: [
      {
        name: "Blog",
        href: "https://bakingai.com/blog",
      },
      {
        name: "Case Study",
        href: "/case-studies",
      },
      {
        name: "Partners & Products",
        href: "/partners",
      },
    ],
  },
  {
    title: "About",
    href: "/about",
  },
];

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const toggleDropdown = (title: string) => {
    setOpenDropdown(openDropdown === title ? null : title);
  };

  return (
    <nav className="sticky top-0 bg-zapier-offwhite z-50 shadow-sm">
      <div className="zapier-container flex justify-between items-center py-[1em]">
        {/* Logo */}
        <div className="flex items-center">
          <Link href="/" className="mr-6  w-[8em] ">
            <img
              src="/bakingAITransparent.png"
              alt="baking AI logo"
              className="h-3em] -mt-4 "
            />
          </Link>
        </div>
        <NavigationMenu className="hidden lg:block">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Solutions</NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="grid w-[800px] gap-3 p-6 md:grid-cols-3">
                  {/* Main Products Section */}
                  <div className="col-span-2 space-y-6">
                    <div>
                      <h3 className="mb-4 text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                        Automate the work. Amplify the marketing.
                      </h3>
                      <div className="space-y-8">
                        <div>
                          <div className="flex space-x-2">
                            <Zap className="h-5 w-5  mt-0.5" />
                            <h4 className="text-sm font-medium">
                              Workflow Automations
                            </h4>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Build, Run, and Optimise campaigns automatically
                          </p>
                        </div>
                        <div>
                          <div className="flex space-x-2">
                            <Database className="h-5 w-5  mt-0.5" />
                            <h4 className="text-sm font-medium">
                              integrations
                            </h4>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Connect your tools and data in one place
                          </p>
                        </div>
                        <div>
                          <div className="flex space-x-2">
                            <Layout className="h-5 w-5  mt-0.5" />
                            <h4 className="text-sm font-medium">
                              Smart Databases
                            </h4>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Store and organise campaign data for action
                          </p>
                        </div>
                        <div>
                          <div className="flex space-x-2">
                            <Cable className="h-5 w-5  mt-0.5" />
                            <h4 className="text-sm font-medium">
                              Custom Interfaces
                            </h4>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Create dashboards and pages tailored to your team
                          </p>
                        </div>
                        <div>
                          <div className="flex space-x-2">
                            <CircleFadingArrowUp className="h-5 w-5  mt-0.5" />
                            <h4 className="text-sm font-medium">AI Upgrades</h4>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Use AI to write, design, and optimize faster
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* What's New Section */}
                  <div className="space-y-4">
                    <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                      What's new
                    </h3>
                    <div className="space-y-3">
                      <Link
                        href={"/solutions/ai-content-creation"}
                        className="rounded-md p-3 block  border space-y-2 hover:bg-accent"
                      >
                        <div className="flex items-center justify-between space-x-2">
                          <span className="text-sm font-medium">
                            AI Content Creation
                          </span>
                          <span className="px-2 py-0.5 text-xs bg-primary/10 text-primary rounded-full">
                            New
                          </span>
                        </div>
                      </Link>

                      <Link
                        href={"/solutions/ai-marketing-services"}
                        className="rounded-md border block space-y-2 p-3 hover:bg-accent"
                      >
                        <div className="flex items-center justify-between space-x-2">
                          <span className="text-sm font-medium">
                            AI Marketing
                          </span>
                          <span className="px-2 py-0.5 text-xs bg-primary/10 text-primary rounded-full">
                            New
                          </span>
                        </div>
                      </Link>

                      <Link
                        href={"/solutions/generative-ai"}
                        className="rounded-md border block space-y-2 p-3 hover:bg-accent"
                      >
                        <div className="flex items-center justify-between space-x-2">
                          <span className="text-sm font-medium">
                            Generative AI Strategy
                          </span>
                          <span className="px-2 py-0.5 text-xs bg-primary/10 text-primary rounded-full">
                            New
                          </span>
                        </div>
                      </Link>

                      <Link
                        href={"/solutions/sxo"}
                        className="rounded-md border block space-y-2 p-3 hover:bg-accent"
                      >
                        <div className="flex items-center justify-between space-x-2">
                          <span className="text-sm font-medium">
                            Search Experience Optimization (SXO)
                          </span>
                          <span className="px-2 py-0.5 text-xs bg-primary/10 text-primary rounded-full">
                            New
                          </span>
                        </div>
                      </Link>

                      <Link
                        href={"/solutions/product-development"}
                        className="rounded-md border block space-y-2 p-3 hover:bg-accent"
                      >
                        <div className="flex items-center justify-between space-x-2">
                          <span className="text-sm font-medium">
                            Product Development
                          </span>
                          <span className="px-2 py-0.5 text-xs bg-primary/10 text-primary rounded-full">
                            New
                          </span>
                        </div>
                      </Link>

                      <Link
                        className="rounded-md border block space-y-2 p-3 hover:bg-accent"
                        href={"/solutions/product-optimisations"}
                      >
                        <div className="flex items-center justify-between space-x-2">
                          <span className="text-sm font-medium">
                            Product Optimization
                          </span>
                          <span className="px-2 py-0.5 text-xs bg-primary/10 text-primary rounded-full">
                            New
                          </span>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger>Explore</NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="grid w-[600px] gap-4 p-6 md:grid-cols-2">
                  <div className="space-y-4">
                    <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                      By Industry
                    </h3>
                    <div className="space-y-2 ">
                      <div className="text-sm font-medium">E-commerce</div>
                      <div className="text-sm font-medium">SaaS</div>
                      <div className="text-sm font-medium">Healthcare</div>
                      <div className="text-sm font-medium">
                        Financial Services
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <NavigationMenuLink asChild>
                        <a
                          className="block p-2 rounded-md hover:bg-accent transition-colors"
                          href="https://bakingai.com/blog"
                        >
                          <span className="text-sm font-medium">Blog</span>
                        </a>
                      </NavigationMenuLink>
                      <NavigationMenuLink asChild>
                        <a
                          className="block p-2 rounded-md hover:bg-accent transition-colors"
                          href="/case-studies"
                        >
                          <span className="text-sm font-medium">
                            Case Study
                          </span>
                        </a>
                      </NavigationMenuLink>
                      <NavigationMenuLink asChild>
                        <a
                          className="block p-2 rounded-md hover:bg-accent transition-colors"
                          href="/partners"
                        >
                          <span className="text-sm font-medium">
                            Partners & Product
                          </span>
                        </a>
                      </NavigationMenuLink>
                    </div>
                  </div>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink
                className={cn(
                  "group inline-flex h-10 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none",
                )}
                href="/about"
              >
                About
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
        {/* Action Buttons */}
        <div className="hidden lg:flex items-center space-x-4">
          <Link href="/use-cases" className="zapier-nav-link">
            Use Case
          </Link>
          <div className="h-6 border-r border-gray-300 mx-2"></div>
          <Link href="/connect" className="zapier-btn-primary">
            Contact Sales
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-zapier-dark focus:outline-none"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden pb-6 pt-2 zapier-container">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <div key={link.title}>
                {link.href ? (
                  <Link
                    href={link.href}
                    className="block py-2 text-zapier-dark font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.title}
                  </Link>
                ) : (
                  <>
                    <button
                      className="flex items-center justify-between w-full py-2 text-zapier-dark font-medium"
                      onClick={() => toggleDropdown(link.title)}
                    >
                      {link.title}
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${openDropdown === link.title ? "rotate-180" : ""}`}
                      />
                    </button>
                    {openDropdown === link.title && (
                      <div className="pl-4 py-2 space-y-2">
                        {link.sublinks?.map((subItem) => (
                          <Link
                            href={subItem.href}
                            key={subItem.name}
                            className="block py-1 text-zapier-dark hover:text-zapier-blue"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            {subItem.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            ))}
            <div className="pt-4 border-t border-gray-200 mt-4 space-y-3">
              <Link href="/use-cases" className=" block">
                Use Case
              </Link>
              <Link
                href="/connect"
                className="zapier-btn-primary block text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact sales
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
