import { usePathname } from "next/navigation";
import translations from "./homeTranslations.json";

const decode = (s: string) => s.replace(/&apos;|&#39;/g, "'").replace(/&amp;/g, "&").replace(/&quot;/g, '"');

export function useTranslation() {
  const english = usePathname() === "/en";
  return (key: string) => english ? (translations as Record<string, string>)[key] || decode(key) : decode(key);
}
