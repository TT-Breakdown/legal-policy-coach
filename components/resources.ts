export const email = "appleteama0123@gmail.com";
export const resources = [
  {
    href: "/privacy", title: "Privacy Policy", icon: "shield",
    description: "How your data & videos are protected. Learn how TTCoach collects, uses, retains, and deletes your account and training data.",
    action: "View Privacy Policy",
  },
  {
    href: "/terms", title: "Terms of Use", icon: "book",
    description: "Service terms and coaching guidelines. Review the terms governing your use of TTCoach video breakdown, drill scheduling, and coaching tools.",
    action: "View Terms of Use",
  },
  {
    href: "/support", title: "Support", icon: "headphones",
    description: `Need help with your account, squad invitations, match videos, or data deletion? Contact ${email}.`,
    action: "Go to Support",
  },
] as const;
