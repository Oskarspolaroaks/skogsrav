import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { PolicyBody } from "@/components/PolicyBody";
import policyMd from "@/content/privacy-policy.md?raw";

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
            <PolicyBody markdown={policyMd} title="Privacy Policy" />
          </motion.article>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
