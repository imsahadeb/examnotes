import type { SitePage } from "./types";

export const RESERVED_PAGE_SLUGS = new Set([
  "about",
  "editorial-policy",
  "disclaimer",
  "privacy-policy",
  "terms",
  "contact",
]);

export function getPublicPagePath(slug: string): string {
  return RESERVED_PAGE_SLUGS.has(slug) ? `/${slug}` : `/pages/${slug}`;
}

export interface DefaultPageSeed {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  contentHtml: string;
  seoTitle: string;
  seoDescription: string;
  status: SitePage["status"];
  showInFooter: boolean;
  isSystem: boolean;
  sortOrder: number;
}

export const DEFAULT_SITE_PAGES: DefaultPageSeed[] = [
  {
    id: "page_about",
    slug: "about",
    title: "About ExamNotes",
    subtitle:
      "A focused, distraction-free study notes reader built for Indian government exam aspirants.",
    seoTitle: "About ExamNotes",
    seoDescription:
      "Learn about ExamNotes — structured, subject-wise study notes and practice quizzes for UPSC, SSC, Banking, Railways, and State PSC exams.",
    status: "published",
    showInFooter: true,
    isSystem: true,
    sortOrder: 1,
    contentHtml: `<h2>Our Mission</h2>
<p>ExamNotes provides clean, well-structured, textbook-style study notes for aspirants preparing for competitive government examinations including UPSC, SSC, Banking, Railways, Defence, and State PSC exams.</p>
<h2>How Our Notes Are Organized</h2>
<ul>
  <li><strong>Subject-wise modules:</strong> Every core exam subject is grouped into clear, numbered chapters.</li>
  <li><strong>Distraction-free reader:</strong> Read in standard web mode or full-screen book mode with progress tracking.</li>
  <li><strong>Quick-check quizzes:</strong> Reinforce key facts immediately at the end of chapters.</li>
  <li><strong>Structured revision summaries:</strong> High-yield takeaways designed for fast pre-exam revision.</li>
</ul>`,
  },
  {
    id: "page_editorial_policy",
    slug: "editorial-policy",
    title: "Content Policy",
    subtitle:
      "Standards governing accuracy, syllabus alignment, and corrections across our study notes.",
    seoTitle: "Content Policy",
    seoDescription:
      "Read our standards for accuracy, primary-source verification, and syllabus alignment for government exam study notes.",
    status: "published",
    showInFooter: true,
    isSystem: true,
    sortOrder: 2,
    contentHtml: `<h2>1. Source Verification</h2>
<p>Notes are cross-checked against standard public textbooks, constitutional texts, government portals, and official exam syllabi.</p>
<h2>2. Corrections &amp; Updates</h2>
<p>If you spot a factual discrepancy, outdated figure, or typo in any chapter, please reach out via our Contact page so we can review and update it promptly.</p>`,
  },
  {
    id: "page_disclaimer",
    slug: "disclaimer",
    title: "Disclaimer",
    subtitle:
      "Please read carefully before relying on study notes for exam preparation.",
    seoTitle: "Disclaimer",
    seoDescription:
      "Educational disclaimer stating that ExamNotes is an independent study resource not affiliated with any government exam board.",
    status: "published",
    showInFooter: true,
    isSystem: true,
    sortOrder: 3,
    contentHtml: `<h2>Educational Reference Only</h2>
<p>All notes, summaries, and practice quizzes on ExamNotes are provided solely for educational and exam-preparation purposes. ExamNotes is an independent platform and is not affiliated with UPSC, SSC, IBPS, RRB, or any government commission.</p>
<h2>Official Notifications</h2>
<p>Always verify exam dates, eligibility criteria, syllabus changes, and statutory amendments directly from official government notifications and gazettes.</p>`,
  },
  {
    id: "page_privacy_policy",
    slug: "privacy-policy",
    title: "Privacy Policy",
    subtitle:
      "How ExamNotes collects, uses, stores, protects, and lets you control your personal data.",
    seoTitle: "Privacy Policy",
    seoDescription:
      "Full industry-standard Privacy Policy for ExamNotes explaining data collection, purpose, necessity, cookies, Google OAuth Limited Use compliance, security, retention, and user rights.",
    status: "published",
    showInFooter: true,
    isSystem: true,
    sortOrder: 4,
    contentHtml: `<p><strong>Effective Date:</strong> December 31, 2026 &nbsp;&middot;&nbsp; <strong>Last Updated:</strong> December 31, 2026</p>
<p>ExamNotes (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) operates the educational website accessible at <strong>notes.investingradar.in</strong> (the &ldquo;Service&rdquo;). This Privacy Policy explains what information we collect, why collecting it is necessary, how we use and protect it, which third-party service providers help us run the Service, how long we retain information, and the rights you have over your personal data — including under India&rsquo;s <strong>Digital Personal Data Protection Act, 2023 (DPDP Act)</strong> and internationally recognized privacy principles (such as GDPR and CCPA).</p>

<h2>1. Information We Collect &amp; Why It Is Necessary</h2>
<p>We follow the principle of <strong>data minimization</strong>: we collect only the information strictly necessary to provide study notes, interactive quizzes, account authentication, cross-device progress syncing, and platform reliability.</p>

<h3>1.1 Account &amp; Authentication Data</h3>
<ul>
  <li><strong>Email &amp; Password Accounts:</strong> Full name, email address, verification status, and a salted cryptographic hash of your password (generated using <code>scrypt</code> — we <strong>never</strong> store plaintext passwords). <em>Why necessary:</em> To create your account, verify that you own your email address, authenticate logins, prevent unauthorized access, and send password-reset links when requested.</li>
  <li><strong>Single Sign-On (OAuth) Accounts (Google, GitHub, X, Facebook):</strong> If you voluntarily choose to sign in using an external provider, we receive only basic identity fields permitted by non-sensitive scopes (such as <code>openid</code>, <code>email</code>, and <code>profile</code>): your name, email address, profile avatar URL, and the provider&rsquo;s unique account identifier. We <strong>never</strong> request access to your contacts, emails, Drive files, calendars, posts, or private messages. <em>Why necessary:</em> To identify your account securely without creating another password.</li>
  <li><strong>Security &amp; Role Metadata:</strong> Account role (<code>user</code> or <code>admin</code>), account status (active or blocked), creation date, and last login timestamp. <em>Why necessary:</em> To enforce access control, prevent abuse, and maintain account audit integrity.</li>
</ul>

<h3>1.2 Learning Progress &amp; Quiz Data</h3>
<ul>
  <li><strong>Completed Chapters:</strong> IDs of chapters you manually mark as complete or finish reading, along with completion timestamps.</li>
  <li><strong>Quiz Attempts &amp; Scores:</strong> Your selected answers, number of correct/answered questions, total questions, and last updated timestamp per chapter.</li>
  <li><em>Why necessary:</em> To show your personal progress bar, preserve quiz accuracy across reloads, and synchronize your learning state seamlessly across your phone, tablet, and computer when signed in.</li>
</ul>

<h3>1.3 Local Browser Storage (Guest &amp; Preference Data)</h3>
<p>Even without creating an account, ExamNotes stores lightweight preferences and guest progress locally in your browser using <code>localStorage</code> so the platform stays instant and personalized on your device:</p>
<ul>
  <li><code>ir_learn_completed_v1</code> — List of completed chapter IDs.</li>
  <li><code>ir_learn_quiz_v1</code> — Saved quiz answers and scores per chapter.</li>
  <li><code>ir_learn_sound_v1</code> — Quiz sound effect preference (on/off).</li>
  <li>Language (English / Bengali) and book-reader display settings (theme and font size).</li>
</ul>
<p>When you sign in, any guest progress saved in your browser is automatically merged into your PostgreSQL account so you do not lose past work. You can clear <code>localStorage</code> anytime from your browser settings.</p>

<h3>1.4 Usage Analytics &amp; Technical Logs</h3>
<ul>
  <li><strong>Aggregated Analytics:</strong> Page views, subject/chapter popularity, browser/device category, approximate region, referrer URL, and Core Web Vitals performance metrics (via our internal analytics tracker and Vercel Analytics / Speed Insights).</li>
  <li><strong>Server &amp; Security Logs:</strong> Standard HTTP request logs (such as error traces and timestamped API status codes) needed to diagnose outages, prevent automated scraping, and protect service stability.</li>
  <li><em>Why necessary:</em> To measure which exam notes are most helpful, improve reading speed on mobile networks, and detect malicious traffic or bugs.</li>
</ul>

<h2>2. How We Use Your Information</h2>
<p>We use collected information strictly for the following legitimate purposes:</p>
<ol>
  <li><strong>Delivering the Service:</strong> Displaying study notes, tracking chapter completion, scoring quizzes, and syncing progress across devices.</li>
  <li><strong>Authentication &amp; Security:</strong> Verifying email ownership, issuing secure <code>HttpOnly</code> session cookies, resetting forgotten passwords, preventing account takeover, and enforcing blocked-account rules.</li>
  <li><strong>Transactional Emails:</strong> Sending strictly necessary account emails via Resend — specifically <em>email verification links</em>, <em>welcome emails</em> after verification, and <em>password reset links</em>. We do <strong>not</strong> send spam or sell your email to marketers.</li>
  <li><strong>Platform Improvement:</strong> Identifying slow pages, broken links, or high-demand exam chapters using aggregated metrics.</li>
  <li><strong>Legal Compliance:</strong> Meeting applicable legal obligations, resolving disputes, and enforcing our Terms of Service.</li>
</ol>
<p><strong>We do not sell, rent, trade, or monetize your personal data.</strong></p>

<h2>3. Google API Services User Data Policy (Limited Use Disclosure)</h2>
<p>ExamNotes&rsquo;s use and transfer of information received from Google APIs to any other app will adhere strictly to the <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer">Google API Services User Data Policy</a>, including the <strong>Limited Use requirements</strong>. Specifically:</p>
<ul>
  <li>We request only the minimum non-sensitive scopes (<code>openid</code>, <code>email</code>, <code>profile</code>).</li>
  <li>We use Google user data solely to authenticate your ExamNotes account and display your name and profile avatar inside your account menu.</li>
  <li>We do not use Google user data for targeted advertising, profiling, creditworthiness, or resale, nor do we allow humans to read it except with your explicit consent or as required for security/legal compliance.</li>
</ul>

<h2>4. Cookies &amp; Session Technologies</h2>
<p>We use minimal, essential cookies required for secure operation:</p>
<ul>
  <li><strong>Authentication Session Cookie (Auth.js JWT):</strong> An <code>HttpOnly</code>, <code>SameSite=Lax</code> (and <code>Secure</code> over HTTPS) signed cookie that keeps you logged in for up to 30 days without storing raw database credentials in your browser.</li>
  <li><strong>CSRF Protection Cookie:</strong> Used automatically by Auth.js to protect login, logout, and OAuth callbacks against cross-site request forgery attacks.</li>
  <li><strong>Analytics Identifiers:</strong> Privacy-respecting aggregated metrics used to measure page visits and site performance.</li>
</ul>
<p>You can disable cookies in your browser settings, though disabling essential cookies will prevent signing in to your ExamNotes account.</p>

<h2>5. Third-Party Service Providers &amp; Data Sharing</h2>
<p>We share data only with trusted infrastructure processors bound by strict confidentiality and security obligations — strictly as needed to operate ExamNotes:</p>
<ul>
  <li><strong>PostgreSQL Database Hosting:</strong> Securely stores user profiles, hashed passwords, verification/reset tokens, completed chapters, and quiz scores.</li>
  <li><strong>Resend (Transactional Email):</strong> Processes your email address solely to deliver verification, welcome, and password-reset messages.</li>
  <li><strong>OAuth Identity Providers (Google, GitHub, X, Facebook):</strong> Invoked only when you actively click to sign in with that provider.</li>
  <li><strong>Vercel (Hosting, Analytics &amp; Speed Insights):</strong> Serves the web application and collects aggregated performance telemetry.</li>
</ul>
<p>We may also disclose information if legally required by a valid court order, government authority, or to protect the rights, safety, and integrity of ExamNotes and its users.</p>

<h2>6. Data Security</h2>
<p>We implement industry-standard technical and organizational safeguards:</p>
<ul>
  <li><strong>Password Protection:</strong> Passwords are hashed using Node.js <code>crypto.scrypt</code> with a unique random per-user salt and verified using constant-time comparison (<code>timingSafeEqual</code>).</li>
  <li><strong>One-Time Tokens:</strong> Email verification (24-hour expiry) and password reset (1-hour expiry) tokens are cryptographically random and stored exclusively as <strong>SHA-256 hashes</strong> in PostgreSQL; they are invalidated immediately upon use.</li>
  <li><strong>Transport Encryption:</strong> All data in transit is protected by HTTPS/TLS encryption.</li>
  <li><strong>Access Controls:</strong> Administrative APIs require authenticated administrator role verification (and fail closed to unauthorized users).</li>
</ul>
<p>No method of electronic transmission or storage is 100% immune from risk, so please use a strong, unique password and keep your account credentials confidential.</p>

<h2>7. Data Retention &amp; Deletion</h2>
<ul>
  <li><strong>Active Accounts:</strong> Account profiles and learning progress are retained while your account remains active so your history stays available whenever you return.</li>
  <li><strong>Verification &amp; Reset Tokens:</strong> Expire automatically (24 hours for verification, 1 hour for password reset) and are invalidated upon use or when a newer token is issued.</li>
  <li><strong>Account Deletion:</strong> When your account is deleted (upon request or by an administrator), your row in <code>auth_users</code> is permanently deleted, which automatically cascades and deletes all associated learning progress (<code>user_learn_progress</code>), quiz attempts (<code>user_quiz_attempts</code>), and tokens (<code>auth_tokens</code>).</li>
  <li><strong>Local Browser Data:</strong> Remains on your device until you clear site storage or browser data.</li>
</ul>

<h2>8. Your Privacy Rights</h2>
<p>Depending on your jurisdiction (including under India&rsquo;s <strong>DPDP Act 2023</strong>, GDPR, and similar laws), you have the right to:</p>
<ul>
  <li><strong>Access &amp; Review:</strong> View your profile, sign-in method, and email verification status anytime on your <a href="/account">Account</a> page.</li>
  <li><strong>Correction:</strong> Request updates to inaccurate name or email information.</li>
  <li><strong>Deletion / Erasure:</strong> Request permanent deletion of your account and all stored learning data by emailing us.</li>
  <li><strong>Withdraw Consent:</strong> Stop using OAuth or request disconnection/deletion of your account at any time.</li>
  <li><strong>Grievance Redressal:</strong> Contact our support team directly with any privacy complaint or concern; we aim to respond within 7 business days.</li>
</ul>

<h2>9. Children&rsquo;s Privacy</h2>
<p>ExamNotes is intended for students and adult learners preparing for competitive government examinations. We do not knowingly collect personal information from children under 13 years of age (or the applicable minimum age in your jurisdiction) without verifiable parental consent. If you believe a child has submitted personal data without consent, please contact us so we can promptly remove it.</p>

<h2>10. International Data Transfers</h2>
<p>Our hosting, database, and email processors may operate servers outside your home state or country. Where data is processed internationally, we rely on reputable cloud providers that apply appropriate encryption and contractual data-protection safeguards.</p>

<h2>11. Changes to This Privacy Policy</h2>
<p>We may update this Privacy Policy periodically as we add new features or reflect legal updates. When changes are made, we will update the <strong>&ldquo;Last Updated&rdquo;</strong> date at the top of this page. Continued use of the Service after changes constitutes acceptance of the revised policy.</p>

<h2>12. Contact Us</h2>
<p>For privacy inquiries, data-access requests, account deletion requests, or grievances, please contact:<br />
<strong>ExamNotes Privacy &amp; Support Team</strong><br />
Email: <a href="mailto:supports@notes.investingradar.in">supports@notes.investingradar.in</a><br />
Website: <a href="https://notes.investingradar.in">https://notes.investingradar.in</a></p>`,
  },
  {
    id: "page_terms",
    slug: "terms",
    title: "Terms of Service",
    subtitle:
      "Terms, rules, and conditions governing your access to ExamNotes study materials, accounts, and quizzes.",
    seoTitle: "Terms of Service",
    seoDescription:
      "Read the complete Terms of Service governing ExamNotes accounts, email verification, acceptable use, intellectual property, educational disclaimers, and limitation of liability.",
    status: "published",
    showInFooter: true,
    isSystem: true,
    sortOrder: 5,
    contentHtml: `<p><strong>Effective Date:</strong> December 31, 2026 &nbsp;&middot;&nbsp; <strong>Last Updated:</strong> December 31, 2026</p>
<p>Welcome to <strong>ExamNotes</strong> (<strong>notes.investingradar.in</strong>). By accessing, browsing, creating an account on, or using any part of the Service, you agree to be bound by these Terms of Service (&ldquo;Terms&rdquo;) and our <a href="/privacy-policy">Privacy Policy</a>. If you do not agree to these Terms, please discontinue use of the Service.</p>

<h2>1. Eligibility &amp; Acceptance</h2>
<p>You must be at least 13 years old (or the minimum legal age to consent in your jurisdiction) to create an account. If you are under 18, you confirm that you have permission from a parent or legal guardian to use ExamNotes. By registering or continuing to browse, you represent that you have the legal capacity to accept these Terms.</p>

<h2>2. User Accounts, Verification &amp; Security</h2>
<ul>
  <li><strong>Accurate Information:</strong> You agree to provide accurate, current information when registering (including a valid email address you control).</li>
  <li><strong>Mandatory Email Verification:</strong> Accounts created with an email and password <strong>must be verified</strong> via the confirmation link sent to your email address before signing in. Unverified accounts cannot log in or sync data.</li>
  <li><strong>Single Sign-On (OAuth):</strong> You may optionally sign in using supported third-party providers (such as Google, GitHub, X, or Facebook). Your use of those providers is also governed by their respective terms and privacy policies.</li>
  <li><strong>Credential Responsibility:</strong> You are responsible for maintaining the confidentiality of your password and for all activity conducted under your account. Notify us immediately at <a href="mailto:supports@notes.investingradar.in">supports@notes.investingradar.in</a> if you suspect unauthorized access.</li>
  <li><strong>One Personal Account:</strong> Accounts are for individual, personal study use and may not be shared, sold, or transferred to others.</li>
</ul>

<h2>3. Acceptable Use Policy</h2>
<p>You agree to use ExamNotes solely for lawful, personal, non-commercial educational purposes. You must <strong>not</strong>:</p>
<ul>
  <li>Perform automated scraping, crawling, harvesting, or bulk downloading of chapters, quizzes, visuals, or user data using bots, scripts, or data-mining tools.</li>
  <li>Republish, mirror, resell, commercially redistribute, or repackage ExamNotes study notes, diagrams, maps, or practice questions without prior written permission.</li>
  <li>Attempt to bypass authentication, access administrative routes or other users&rsquo; accounts, probe vulnerabilities, inject malicious code, or disrupt servers/databases.</li>
  <li>Impersonate another person, submit fraudulent account details, or abuse password-reset/verification email endpoints.</li>
  <li>Use the Service for any unlawful, defamatory, infringing, or harmful activity.</li>
</ul>

<h2>4. Account Suspension, Blocking &amp; Termination</h2>
<p>We reserve the right to suspend, block, or permanently delete any account — with or without prior notice — if we reasonably believe you have violated these Terms, engaged in abuse or automated scraping, threatened system security, or acted unlawfully. Blocked accounts immediately lose login and API access. You may stop using the Service or request deletion of your account at any time by emailing <a href="mailto:supports@notes.investingradar.in">supports@notes.investingradar.in</a>.</p>

<h2>5. Intellectual Property Rights</h2>
<p>All original content on ExamNotes — including structured chapter text, bilingual translations (English and Bengali), custom diagrams, maps, timelines, quiz questions and explanations, visual designs, software code, and the <strong>ExamNotes</strong> name and logo — is owned by ExamNotes or its licensors and protected by applicable copyright, trademark, and intellectual property laws.</p>
<p>Subject to your compliance with these Terms, we grant you a limited, revocable, non-exclusive, non-transferable license to view and study the materials on ExamNotes solely for your own personal exam preparation. No rights are transferred to you beyond this limited license.</p>

<h2>6. Educational Content Disclaimer (No Government Affiliation)</h2>
<ul>
  <li><strong>Independent Platform:</strong> ExamNotes is an independent educational study resource and is <strong>not</strong> affiliated with, endorsed by, or connected to UPSC, SSC, RRB, IBPS, SBI, State PSCs, or any government body.</li>
  <li><strong>Verify Official Sources:</strong> While we strive for factual accuracy and clarity, syllabus requirements, exam dates, statutory amendments, and official answer keys change periodically. Always verify critical information against official government notifications, gazettes, and exam board circulars.</li>
  <li><strong>No Outcome Guarantee:</strong> Using ExamNotes study notes or practice quizzes does not guarantee passing any examination, achieving a specific score, or securing employment or admission.</li>
</ul>

<h2>7. Third-Party Services &amp; External Links</h2>
<p>The Service may contain reference links to third-party websites or rely on third-party providers (such as Google, GitHub, X, Facebook, Resend, and Vercel). We do not control and are not responsible for the content, availability, accuracy, or practices of external websites. Accessing third-party links is at your own discretion and risk.</p>

<h2>8. Privacy &amp; Data Protection</h2>
<p>Your use of ExamNotes is subject to our <a href="/privacy-policy">Privacy Policy</a>, which explains how we collect, store, process, and protect your account details, quiz scores, and reading progress.</p>

<h2>9. Service Availability &amp; Modifications</h2>
<p>We continually expand chapters, update notes, and improve features. We reserve the right to modify, suspend, or discontinue any feature, subject, chapter, or part of the Service at any time without liability. We do not guarantee uninterrupted, error-free, or permanently continuous availability.</p>

<h2>10. Disclaimer of Warranties</h2>
<p>To the maximum extent permitted by applicable law, ExamNotes is provided on an <strong>&ldquo;AS IS&rdquo;</strong> and <strong>&ldquo;AS AVAILABLE&rdquo;</strong> basis, without warranties of any kind, whether express or implied, including implied warranties of merchantability, fitness for a particular purpose, accuracy, completeness, or non-infringement.</p>

<h2>11. Limitation of Liability</h2>
<p>To the fullest extent permitted by applicable law, ExamNotes, its operators, contributors, and affiliates shall not be liable for any indirect, incidental, special, consequential, or punitive damages — including loss of data, study progress, exam opportunities, revenue, or goodwill — arising out of or relating to your use of (or inability to use) the Service, even if advised of the possibility of such damages.</p>

<h2>12. Indemnification</h2>
<p>You agree to indemnify and hold harmless ExamNotes and its operators from any claims, liabilities, damages, losses, or expenses (including reasonable legal fees) arising from your violation of these Terms, your misuse of the Service, or your infringement of any third-party right.</p>

<h2>13. Governing Law &amp; Dispute Resolution</h2>
<p>These Terms are governed by and construed in accordance with the laws of <strong>India</strong>, without regard to conflict-of-law principles. Any disputes arising under or relating to these Terms shall be subject to the exclusive jurisdiction of the competent courts in India. Before initiating formal proceedings, we encourage contacting us directly so we can attempt to resolve the issue amicably.</p>

<h2>14. Severability, Entire Agreement &amp; Updates</h2>
<ul>
  <li><strong>Severability:</strong> If any provision of these Terms is held invalid or unenforceable, the remaining provisions continue in full force and effect.</li>
  <li><strong>Entire Agreement:</strong> These Terms together with the Privacy Policy constitute the entire agreement between you and ExamNotes regarding the Service.</li>
  <li><strong>Updates:</strong> We may revise these Terms from time to time by posting an updated version on this page with a revised &ldquo;Last Updated&rdquo; date. Continued use of the Service after any update indicates acceptance of the revised Terms.</li>
</ul>

<h2>15. Contact Information</h2>
<p>If you have questions about these Terms, wish to report a factual error or copyright concern, or need account assistance, please contact:<br />
<strong>ExamNotes Support</strong><br />
Email: <a href="mailto:supports@notes.investingradar.in">supports@notes.investingradar.in</a><br />
Website: <a href="https://notes.investingradar.in">https://notes.investingradar.in</a></p>`,
  },
  {
    id: "page_contact",
    slug: "contact",
    title: "Contact",
    subtitle:
      "Report corrections, suggest exam topics, or reach out with questions.",
    seoTitle: "Contact",
    seoDescription:
      "Contact ExamNotes to suggest new government exam subjects, report factual corrections, or ask questions.",
    status: "published",
    showInFooter: true,
    isSystem: true,
    sortOrder: 6,
    contentHtml: `<h2>Corrections &amp; Topic Suggestions</h2>
<p>Please include the subject and chapter title when reporting a correction or requesting a new exam topic.</p>`,
  },
];

export function getDefaultPageBySlug(slug: string): DefaultPageSeed | undefined {
  return DEFAULT_SITE_PAGES.find((p) => p.slug === slug);
}
