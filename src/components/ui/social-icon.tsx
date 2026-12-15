import { Github, Linkedin, Dribbble, Instagram, Youtube, Mail, GraduationCap, type LucideProps } from "lucide-react";
import type { SocialId } from "@/content/site";

function XLogo({ size = 24, ...props }: LucideProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} {...props}>
      <path fill="currentColor" d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.47l8.6-9.835L0 1.154h7.594l5.243 6.932 6.064-6.933Zm-1.29 19.49h2.039L6.488 3.24H4.3l13.31 17.404Z" />
    </svg>
  );
}

const icons: Record<SocialId, React.ComponentType<LucideProps>> = {
  github: Github,
  linkedin: Linkedin,
  twitter: XLogo,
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
