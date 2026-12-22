import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'MafiaX Privacy Policy',
  description: 'How the MafiaX mobile game handles account, gameplay, chat and purchase data, and how to use your privacy rights.',
  alternates: {
    canonical: 'https://kurzai.com/mafiax-privacy-policy',
  },
};

export default function MafiaXPrivacyPolicy() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] px-5 py-12 text-zinc-300 sm:py-16">
      <article className="mx-auto max-w-3xl space-y-8 leading-relaxed [&_a]:text-indigo-300 [&_a]:underline [&_a]:underline-offset-4 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-white [&_h3]:font-semibold [&_h3]:text-white [&_ol]:space-y-2 [&_ol]:pl-6 [&_ul]:space-y-2 [&_ul]:pl-6">
        <header className="space-y-3 border-b border-white/10 pb-6">
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Privacy Policy for MafiaX</h1>
          <p className="text-sm text-zinc-400">Last Updated: <time dateTime="2026-08-04">04.08.2026</time></p>
        </header>
        <p>MafiaX ("Developer," "we," "us," or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our mobile application, MafiaX (the "App" or "Service"). Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy, please do not access the application.</p>
        <p>We reserve the right to make changes to this Privacy Policy at any time and for any reason. We will alert you about any changes by updating the "Last Updated" date of this Privacy Policy. You are encouraged to periodically review this Privacy Policy to stay informed of updates.</p>

        <section className="space-y-3">
          <h2>1. Information We Collect</h2>
          <p>We may collect information about you in a variety of ways. The information we may collect via the Application depends on the content and materials you use, and includes:</p>
          <h3>1.1. Personal Data:</h3>
          <ol type="a" className="list-[lower-alpha]">
            <li>Account Information: When you register using Sign in with Apple, we receive information from Apple, such as your Apple ID (or a unique identifier), email address (if you choose to share it), and name (if provided). If reviewer codes are used, we may collect the code and associate it with your generated account.</li>
            <li>User Profile Information: Information you voluntarily provide for your user profile, such as username, biography, and profile image (if applicable).</li>
            <li>User Content: Content you create or share within the App, such as messages sent to other users or reports submitted.</li>
            <li>Support Communications: Information you provide when you contact us for support.</li>
          </ol>
          <h3>1.2. Usage Data:</h3>
          <ol type="a" className="list-[lower-alpha]">
            <li>Gameplay Information: Your game progress, statistics (level, XP, currency, stats like strength/defense), achievements, actions taken within the game (e.g., crimes attempted, attacks made, duels fought, simulated crypto exchange activities), inventory, protection status, ban/silence status, and interaction data with game features. This data is essential for the core functionality of the game.</li>
            <li>Device Information: Information about the device you use to access the App, such as IP address, device model, operating system version, unique device identifiers, mobile network information, and App version. This helps us troubleshoot issues and optimize performance.</li>
            <li>Log and Usage Information: Information automatically collected when you access or use the App, including access times, pages viewed, features used, error logs, and other system activity. Used for monitoring stability and identifying potential problems.</li>
          </ol>
          <h3>1.3. Data Collected by Third Parties:</h3>
          <ol type="a" className="list-[lower-alpha]">
            <li>Supabase: We use Supabase for backend services, including authentication, database storage, and potentially real-time features. Supabase may collect data according to its own privacy policy (please refer to Supabase's documentation for details). We store your account data, profile information, game state, and potentially logs on Supabase servers, which are located within the European Union (EU).</li>
            <li>Apple: For authentication via Sign in with Apple, Apple collects data according to its policies.</li>
            <li>Analytics Providers: We do not currently utilize third-party analytics providers but reserve the right to do so in the future (e.g., Google Analytics for Firebase, Mixpanel) to help measure traffic and usage trends. Should we implement such tools, they would collect information according to their own privacy policies, and this policy will be updated accordingly.</li>
            <li>Advertising &amp; Subscriptions: The App includes optional rewarded ads through Google Mobile Ads and offers VIP subscriptions through Apple StoreKit. The data processing associated with these services is described in Section 11.</li>
          </ol>
        </section>

        <section className="space-y-3">
          <h2>2. How We Use Your Information</h2>
          <p>Having accurate information permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you via the Application to:</p>
          <ol type="a" className="list-[lower-alpha]">
            <li>Create and manage your account.</li>
            <li>Operate and maintain the Service, including core gameplay features (e.g., saving progress, enabling interactions like attacks/duels, managing stats, facilitating simulated financial activities like property or crypto exchange, displaying profiles).</li>
            <li>Personalize and improve your experience.</li>
            <li>Monitor and analyze usage and trends to improve the App and develop new features (primarily using aggregated or anonymized data where possible).</li>
            <li>Provide technical support and respond to your inquiries.</li>
            <li>Communicate with you about your account or the Service (e.g., updates, security alerts, support messages).</li>
            <li>Prevent cheating, fraud, or other unauthorized or illegal activities.</li>
            <li>Enforce our Terms of Service and other policies.</li>
            <li>Comply with legal obligations.</li>
            <li>Display user profiles and leaderboards (containing usernames and game stats) to other users as part of the intended game experience.</li>
            <li>Facilitate user-to-user communication (e.g., in-game messaging).</li>
            <li>Process user reports regarding conduct violations.</li>
            <li>Serve, measure, and protect rewarded advertising, including personalized advertising where permitted by law and your consent choices.</li>
          </ol>
        </section>

        <section className="space-y-3">
          <h2>3. Disclosure of Your Information</h2>
          <p>We may share information we have collected about you in certain situations. Your information may be disclosed as follows:</p>
          <ol type="a" className="list-[lower-alpha]">
            <li>By Law or to Protect Rights: If we believe the release of information about you is necessary to respond to legal process, to investigate or remedy potential violations of our policies, or to protect the rights, property, and safety of others, we may share your information as permitted or required by any applicable law, rule, or regulation.</li>
            <li>Third-Party Service Providers: We share necessary information with third-party vendors, service providers, contractors, or agents who perform services for us or on our behalf and require access to such information to do that work (e.g., Supabase for backend hosting and services). We select providers who demonstrate commitment to security and privacy.</li>
            <li>Other Users: Your profile information (username, level, stats, biography, profile picture, join date, last seen status, protection/ban/silence status) may be visible to other users of the Service as part of intended gameplay (e.g., user lists, leaderboards, profiles, duel/attack interactions).</li>
            <li>Business Transfers: We may share or transfer your information in connection with, or during negotiations of, any merger, sale of developer assets, financing, or acquisition of all or a portion of our operations to another company. You will be notified via email and/or a prominent notice on our Service of any change in ownership or uses of your personal information, as well as any choices you may have regarding your personal information.</li>
            <li>With Your Consent: We may disclose your personal information for any other purpose with your consent.</li>
          </ol>
          <p>We do not sell your personal information.</p>
        </section>

        <section className="space-y-3">
          <h2>4. Data Security</h2>
          <p>We use administrative, technical, and physical security measures, including leveraging the security features provided by our backend provider (Supabase), to help protect your personal information. While we have taken reasonable steps and employ standard practices to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable, and no method of data transmission can be guaranteed against any interception or other type of misuse. We are committed to safeguarding your data but cannot guarantee absolute security. Any information disclosed online is inherently vulnerable to interception and misuse by unauthorized parties.</p>
        </section>

        <section className="space-y-3">
          <h2>5. Data Retention</h2>
          <p>We will retain your personal information for as long as your account is active or as needed to provide you the Service, comply with our legal obligations, resolve disputes, and enforce our agreements. After account deletion, some data may be retained in an aggregated or anonymized form for analytical purposes or as required by law.</p>
        </section>

        <section className="space-y-3">
          <h2>6. Your Privacy Rights</h2>
          <p>Depending on your jurisdiction (e.g., GDPR, CCPA), you may have certain rights regarding your personal information, such as:</p>
          <ol type="a" className="list-[lower-alpha]">
            <li>Right to Access: You may have the right to request access to the personal information we hold about you.</li>
            <li>Right to Correction: You may have the right to request correction of inaccurate personal information.</li>
            <li>Right to Deletion: You may have the right to request the deletion of your personal information, subject to certain exceptions (e.g., legal obligations, data required for ongoing service functionality if the account remains active).</li>
            <li>Account Information: You may at any time review or change the information in your account (e.g., username, biography) or terminate your account via the App settings. Account termination will lead to the deletion of associated personal data according to our retention policy.</li>
          </ol>
          <p>To exercise these rights, please contact us using the contact information provided below. We may need to verify your identity before processing your request.</p>
        </section>

        <section className="space-y-3">
          <h2>7. Children's Privacy</h2>
          <p>The Service is not directed to individuals under the age of 18 (or a higher age where required by your jurisdiction), and we do not knowingly collect personal information from minors. Age is confirmed during onboarding via age verification. If we learn that we have collected personal information from a minor without appropriate consent, we will take steps to delete such information as soon as possible. If you believe we might have any information from or about a minor under 18, please contact us.</p>
        </section>

        <section className="space-y-3">
          <h2>8. International Data Transfers</h2>
          <p>Your information, including personal data, is processed and stored via our backend provider, Supabase. Supabase utilizes servers located within the European Union (EU) for data storage associated with this Service. Using the Service means your data may be processed by Supabase according to their data processing agreements and policies. By using the Service, you consent to the processing of your data as described herein and by Supabase, primarily within the EU.</p>
        </section>

        <section className="space-y-3">
          <h2>9. Contact Us</h2>
          <p>If you have any questions or comments about this Privacy Policy, please contact us at: <a href="mailto:cevikdev@gmail.com">cevikdev@gmail.com</a></p>
        </section>

        <section className="space-y-3">
          <h2>10. Monitoring and Moderation (Addendum — 24.10.2025)</h2>
          <p>All messages and in-app activities may be logged and monitored by administrators for safety, moderation, fraud prevention, and legal compliance, consistent with applicable law. Access to logs is restricted to authorized personnel. We retain logs only as long as necessary for the purposes above or as required by law, after which they are deleted or anonymized.</p>
        </section>

        <section className="space-y-3">
          <h2>11. Advertising and Subscriptions (Update — 04.08.2026)</h2>
          <p>This section supersedes any earlier statement that the App does not contain advertising or in-app purchases.</p>
          <ul className="list-disc">
            <li>Rewarded advertising: The App offers optional rewarded ads supplied by Google Mobile Ads. Google and its partners may process device and advertising identifiers, IP address, approximate location derived from IP, ad interactions, consent choices, and diagnostic data to deliver, measure, prevent fraud in, and personalize ads where permitted. Depending on your region and consent choices, ads may be personalized or non-personalized. See Google's privacy policy at <a href="https://policies.google.com/privacy">https://policies.google.com/privacy</a>.</li>
            <li>VIP subscriptions: The App offers auto-renewing VIP subscriptions through Apple StoreKit. Apple processes payment information. We do not receive your full payment-card details. We receive and process product, purchase, subscription-status, expiration, revocation, transaction-identifier, and signed transaction information needed to verify purchases, restore access, prevent fraud, provide VIP benefits, and support users.</li>
            <li>Service providers: VIP entitlement information is sent to our Supabase-hosted backend for verification and account synchronization. Apple, Google, and Supabase process data under their own privacy terms.</li>
            <li>Your choices: You may decline an optional rewarded ad. Advertising consent choices may be available through the consent prompt or device settings. You can manage or cancel subscriptions in your Apple Account's App Store subscription settings.</li>
          </ul>
        </section>
      </article>
    </main>
  );
}
