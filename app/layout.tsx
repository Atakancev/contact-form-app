import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import GameplayEconomyRuleNotice from "./tycoonx-legal/GameplayEconomyRuleNotice";
import CompanyCommerceRuleNotice from "./tycoonx-legal/CompanyCommerceRuleNotice";
import UnionGovernanceRuleNotice from "./tycoonx-legal/UnionGovernanceRuleNotice";
import ArtBeggingRuleNotice from "./tycoonx-legal/ArtBeggingRuleNotice";
import PlayerGovernmentMarketRuleNotice from "./tycoonx-legal/PlayerGovernmentMarketRuleNotice";
import BankCreditMarketsRuleNotice from "./tycoonx-legal/BankCreditMarketsRuleNotice";
import LogisticsJobsCompetitionsRuleNotice from "./tycoonx-legal/LogisticsJobsCompetitionsRuleNotice";
import SocialUgcRuleNotice from "./tycoonx-legal/SocialUgcRuleNotice";
import RealMoneyTradingNotice from "./tycoonx-legal/RealMoneyTradingNotice";
import OfficialPurchaseRefundNotice from "./tycoonx-legal/OfficialPurchaseRefundNotice";
import ControllerIdentityPrivacyNotice from "./tycoonx-legal/ControllerIdentityPrivacyNotice";
import PersonalDataBreachPrivacyNotice from "./tycoonx-legal/PersonalDataBreachPrivacyNotice";
import SiteFooter from "./SiteFooter";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// "./" resolves against each page's own path, so every page gets a self-referencing canonical.
export const metadata: Metadata = {
  metadataBase: new URL("https://kurzai.com"),
  title: "CK Labs Support: TycoonX, MafiaX, CrownX & more",
  description:
    "Contact CK Labs about TycoonX, MafiaX, CrownX, CountFit, Memori and our other games and apps. Find support, waitlists and legal documents in one place.",
  alternates: { canonical: "./" },
  openGraph: { type: "website", siteName: "CK Labs", url: "./", images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "CK Labs games and apps" }] },
  twitter: { card: "summary_large_image", images: ["/og.jpg"] },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <GameplayEconomyRuleNotice />
        <CompanyCommerceRuleNotice />
        <UnionGovernanceRuleNotice />
        <ArtBeggingRuleNotice />
        <PlayerGovernmentMarketRuleNotice />
        <BankCreditMarketsRuleNotice />
        <LogisticsJobsCompetitionsRuleNotice />
        <SocialUgcRuleNotice />
        <RealMoneyTradingNotice />
        <OfficialPurchaseRefundNotice />
        <ControllerIdentityPrivacyNotice />
        <PersonalDataBreachPrivacyNotice />
        <SiteFooter />
        <script src="/visits.js" defer />
      </body>
    </html>
  );
}
