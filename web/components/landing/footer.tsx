import Link from "next/link";
import {B2BSUITE_ANCHOR, FAQ_ANCHOR, FEATURES_ANCHOR, JOINWAITLIST_ANCHOR, USECASES_ANCHOR} from "@/components/landing";

export const Footer = () => {
  const navigationItems = [
    {
      title: "Home",
      href: "/",
      description: "",
      items: [
        {
          title: "Join Waitlist",
          href: `/#${JOINWAITLIST_ANCHOR}`,
        },
        {
          title: "Features",
          href: `/#${FEATURES_ANCHOR}`,
        },
        {
          title: "Use Cases",
          href: `/#${USECASES_ANCHOR}`,
        },
        {
          title: "B2B Suite",
          href: `/#${B2BSUITE_ANCHOR}`,
        },
        {
          title: "FAQ",
          href: `/#${FAQ_ANCHOR}`,
        },
      ]
    },
    {
      title: "Product",
      description: "",
      items: [
        // {
        //   title: "Login",
        //   href: "/login",
        // },
        // {
        //   title: "Register",
        //   href: "/register",
        // },
        // {
        //   title: "Form Builder",
        //   href: "/forms",
        // },
        // {
        //   title: "Form Templates",
        //   href: "/forms",
        // },
      ],
    },
    {
      title: "Company",
      description: "",
      items: [
        // {
        //   title: "About us",
        //   href: "/about",
        // },
        // {
        //   title: "Fundraising",
        //   href: "/fundraising",
        // },
        // {
        //   title: "Investors",
        //   href: "/investors",
        // },
        // {
        //   title: "Contact us",
        //   href: "/contact",
        // },
      ],
    },
  ];

  return (
    <div className="w-full py-20 lg:py-40 bg-foreground text-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div className="flex gap-8 flex-col items-start">
            <div className="flex gap-2 flex-col">
              <h2 className="text-3xl md:text-5xl tracking-tighter max-w-xl font-regular text-left">
                Polyform™
              </h2>
              <p className="text-lg max-w-lg leading-relaxed tracking-tight text-background/75 text-left">
                One Form - Any Platform.
              </p>
            </div>
            <div className="flex gap-20 flex-row">
              {/*<div className="flex flex-col text-sm max-w-lg leading-relaxed tracking-tight text-background/75 text-left">*/}
              {/*  <p>*/}
              {/*    With love from Kazakhstan*/}
              {/*    {" "}*/}
              {/*    <span className="text-lg">*/}
              {/*      🇰🇿*/}
              {/*    </span>*/}
              {/*  </p>*/}
              {/*</div>*/}
              <div className="flex flex-col text-sm max-w-lg leading-relaxed tracking-tight text-background/75 text-left">
                <Link href="/">Terms of service</Link>
                <Link href="/">Privacy Policy</Link>
              </div>
            </div>
          </div>
          <div className="grid lg:grid-cols-3 gap-10 items-start">
            {navigationItems.map((item) => (
              <div
                key={item.title}
                className="flex text-base gap-1 flex-col items-start"
              >
                <div className="flex flex-col gap-2">
                  {item.href ? (
                    <Link
                      href={item.href}
                      className="flex justify-between items-center"
                    >
                      <span className="text-xl">{item.title}</span>
                    </Link>
                  ) : (
                    <p className="text-xl">{item.title}</p>
                  )}
                  {item.items &&
                    item.items.map((subItem) => (
                      <Link
                        key={subItem.title}
                        href={subItem.href}
                        className="flex justify-between items-center"
                      >
                        <span className="text-background/75">
                          {subItem.title}
                        </span>
                      </Link>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};