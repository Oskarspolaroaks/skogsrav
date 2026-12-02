import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import policyMd from "@/content/privacy-policy.md?raw";

const linkCls = "text-orange hover:underline";

function inline(text: string, key: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|([\w.+-]+@[\w-]+\.[\w.]+)|((?:www\.)?(?:skogsrav\.(?:com|lv)|dvi\.gov\.lv|lovable\.dev\/privacy))/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const k = `${key}-${i++}`;
    if (m[1]) out.push(<strong key={k}>{inline(m[1], k)}</strong>);
    else if (m[2]) out.push(<a key={k} href={`mailto:${m[2]}`} className={linkCls}>{m[2]}</a>);
    else if (m[3]) out.push(<a key={k} href={`https://${m[3]}`} target="_blank" rel="noopener noreferrer" className={linkCls}>{m[3]}</a>);
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function PolicyBody() {
  const blocks = policyMd.replace(/\r/g, "").split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  return (
    <>
      {blocks.map((b, idx) => {
        const k = `b${idx}`;
        if (b.startsWith("### ")) return <h3 key={k} className="text-xl font-semibold text-foreground mt-8 mb-3">{inline(b.slice(4), k)}</h3>;
        if (b.startsWith("## ")) return <h2 key={k} className="text-2xl font-semibold text-foreground mt-10 mb-4">{inline(b.slice(3), k)}</h2>;
        if (b.startsWith("# ")) return <h1 key={k} className="heading-page text-foreground mb-8">Privacy Policy</h1>;
        if (/^\*\*Last updated/.test(b)) return <p key={k} className="text-muted-foreground text-sm mb-12">{b.replace(/\*\*/g, "")}</p>;
        if (b.startsWith("- ")) {
          return (
            <ul key={k} className="list-disc pl-6 space-y-2 text-foreground/80 mb-4">
              {b.split("\n").map((l, j) => <li key={j}>{inline(l.replace(/^- /, ""), `${k}-${j}`)}</li>)}
            </ul>
          );
        }
        const lines = b.split("\n");
        return (
          <p key={k} className="text-foreground/80 leading-relaxed mb-4">
            {lines.map((l, j) => (
              <span key={j}>{inline(l.replace(/ {2}$/, ""), `${k}-${j}`)}{j < lines.length - 1 && <br />}</span>
            ))}
          </p>
        );
      })}
    </>
  );
}

export const privacyPolicySEO = {
  title: "Privacy Policy | Skogsräv",
  description: "Privacy Policy for Skogsräv asset recovery services. Learn how we collect, process, store and protect your personal data in accordance with GDPR.",
  canonical: "/privacy-policy",
  keywords: "privacy policy, GDPR, data protection, personal data, Skogsräv",
  breadcrumbs: [
    { name: "Home", url: "/" },
    { name: "Privacy Policy", url: "/privacy-policy" }
  ]
};

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-6 lg:px-8 max-w-4xl">
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="prose prose-lg max-w-none"
          >
            <PolicyBody />
          </motion.article>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
