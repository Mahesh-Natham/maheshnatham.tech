import { Github, Linkedin, Twitter, Dribbble, Instagram, Youtube, Mail, GraduationCap, type LucideProps } from "lucide-react";
import type { SocialId } from "@/content/site";

const icons: Record<SocialId, React.ComponentType<LucideProps>> = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  dribbble: Dribbble,
  instagram: Instagram,
  youtube: Youtube,
  mail: Mail,
  scholar: GraduationCap,
};

/** Resolves a social `id` from site config to its icon. */
export function SocialIcon({ id, ...props }: { id: SocialId } & LucideProps) {
  const Icon = icons[id] ?? Mail;
  return <Icon aria-hidden {...props} />;
}
