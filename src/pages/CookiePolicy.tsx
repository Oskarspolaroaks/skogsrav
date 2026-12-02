import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { PolicyBody } from "@/components/PolicyBody";
import policyMd from "@/content/cookie-policy.md?raw";

export const cookiePolicySEO = {
  title: "Cookie Policy | Skogsräv",
  description: "Cookie Policy for skogsrav.com: which cookies and similar technologies the website uses, why, how long they last and how to manage them.",
  canonical: "/cookie-policy",
  keywords: "cookie policy, cookies, Google Analytics, GDPR, Skogsräv",
  breadcrumbs: [
    { name: "Home", url: "/" },
    { name: "Cookie Policy", url: "/cookie-policy" }
  ]
};

const CookiePolicy = () => {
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
            <PolicyBody markdown={policyMd} title="Cookie Policy" />
          </motion.article>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CookiePolicy;
