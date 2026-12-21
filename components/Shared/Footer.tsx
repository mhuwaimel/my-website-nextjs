import { Github, Linkedin, Instagram } from "lucide-react";
import { dict } from "@/lib/i18n";
import { Button } from "@/components/ui/button";

const socials = [
  { href: "https://www.linkedin.com/in/mhuwimmel/", label: "LinkedIn", Icon: Linkedin },
  { href: "https://github.com/mhuwaimel", label: "GitHub", Icon: Github },
  { href: "https://www.instagram.com/mhuwaimel", label: "Instagram", Icon: Instagram },
];

export default function Footer({ english = false }: { english?: boolean }) {
  return (
    <footer className="page-width flex flex-wrap items-center justify-between gap-2 border-t border-primary py-6">
      <small className="text-muted-foreground">{dict[english ? "ltr" : "rtl"].rights}</small>
      <div className="flex">
        {socials.map(({ href, label, Icon }) => (
          <Button asChild key={label} size="icon" variant="paper">
            <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}><Icon size={20} /></a>
          </Button>
        ))}
      </div>
    </footer>
  );
}
