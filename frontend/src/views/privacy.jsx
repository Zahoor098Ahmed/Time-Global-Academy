import { SiteSetting } from "../ContentContext.jsx";
import { SiteLink } from "../interactions.jsx";
import { legalUpdated } from "../seo.js";
import { Bullets, Callout, ContactDetails, InfoCards, LegalPage } from "./legal.jsx";

const highlights = [
  { icon: "shield", title: "We never sell your data", text: "Your information is used only to run your classes and support your learning." },
  { icon: "users", title: "Shared only with your teachers", text: "Trainers see records for the courses they teach, and parents see their own children." },
  { icon: "eyeOff", title: "No advertising trackers", text: "We use no analytics or advertising cookies. Only those needed to sign in and remember settings." },
  { icon: "check", title: "You stay in control", text: "Ask us at any time to see, correct or delete the information we hold about you." },
];

const sections = [
  {
    id: "about-this-policy",
    title: "About this policy",
    content: <>
      <p><strong><SiteSetting name="name" /></strong> is a Time Global Tech initiative offering hands-on AI, coding, robotics and digital skills courses for children, teens and adults. Classes run live online and in person at our campus in Karachi, Pakistan.</p>
      <p>This privacy policy explains how we collect, use, share and protect personal information when you visit our website, book a free demo class, enrol in a course, or use the student, parent and trainer portals. In this policy, “we”, “us” and “the academy” mean Time Global Academy.</p>
    </>,
  },
  {
    id: "information-we-collect",
    title: "Information we collect",
    content: <>
      <p>We collect only the information we need to offer our courses, and the records created while a student learns with us.</p>
      <InfoCards items={[
        { icon: "document", title: "Admissions and enrolment", text: "Student name and age, parent or guardian name, phone or WhatsApp number, email address, city, chosen course, class format (online or in person), preferred timing and any notes you add." },
        { icon: "calendar", title: "Demo bookings and enquiries", text: "Your name, email and phone number, the student’s name and age, the course or event, preferred date and time, and your message." },
        { icon: "lock", title: "Portal accounts", text: "Your name, email address and a securely hashed password. With Google sign-in, we keep only the account identifier Google provides, never your Google password." },
        { icon: "bulb", title: "Learning and fee records", text: "Course progress, attendance, classwork and project submissions, marks, trainer feedback, results, certificates, fees due and payments recorded by our staff." },
      ]} />
      <p>Parents may also add child profiles with each child’s name and age. If you subscribe to our newsletter, we keep your email address. We do not take card payments on this website.</p>
    </>,
  },
  {
    id: "how-we-use-information",
    title: "How we use your information",
    content: <>
      <Bullets items={[
        "To review admissions, confirm enrolments and place each student in an online or Karachi campus batch.",
        "To deliver classes: share lessons and assignments, take attendance, assess work, publish results and issue certificates.",
        "To share class schedules, online class links and important updates with students and parents.",
        "To manage course fees, instalments and payment records.",
        "To answer enquiries and demo bookings, and to send our newsletter to people who subscribe.",
        "To keep accounts secure, for example by emailing a one-time code when you reset your password.",
      ]} />
      <Callout title="No selling, no advertising">We do not sell, rent or trade personal information, and we do not use it for third-party advertising.</Callout>
    </>,
  },
  {
    id: "who-can-see-it",
    title: "Who can see your information",
    content: <>
      <p>Access is limited by role, so people see only what they need:</p>
      <Bullets items={[
        <><strong>Academy staff</strong> who handle admissions, batches, fees and student support.</>,
        <><strong>Trainers</strong>, only for the courses assigned to them: student names, class format and batch, progress, attendance, classwork, results, and whether fees are paid or pending. Trainers do not see payment amounts.</>,
        <><strong>Parents and guardians</strong>, for the children on their own account. Students see only their own records.</>,
        <><strong>Service providers</strong> who run the website for us, such as our secure database and hosting providers, our email provider, and Google when you choose Google sign-in. They may use the information only to provide these services.</>,
      ]} />
      <p>We may also share information when the law requires it, or when it is needed to protect the safety of a student or others.</p>
    </>,
  },
  {
    id: "online-classes",
    title: "Online classes",
    content: <>
      <p>Live online classes take place on trusted video platforms such as Google Meet or Zoom. Class links appear in the student portal once an enrolment is confirmed. Anything shared during a class is handled by the platform under its own privacy policy.</p>
      <Callout icon="lock" title="Keep class links private">Class links are for enrolled students only. Please do not share them, and do not record a class without the academy’s permission.</Callout>
    </>,
  },
  {
    id: "cookies",
    title: "Cookies and browser storage",
    content: <>
      <p>We use only the cookies and browser storage the website needs to work:</p>
      <Bullets items={[
        <><strong>Sign-in cookies</strong> that keep you securely signed in to your portal. Scripts on the page cannot read them.</>,
        <><strong>Preferences</strong> such as language, light or dark theme, and how you like your courses laid out.</>,
        <><strong>A short-lived copy of public pages</strong>, so the website loads faster.</>,
      ]} />
      <p>We do not use analytics, advertising or social media tracking cookies. Links to WhatsApp and social media take you to those services, which have their own privacy policies.</p>
    </>,
  },
  {
    id: "childrens-privacy",
    title: "Children’s privacy",
    content: <>
      <p>Many of our students are children, so we take extra care with their information.</p>
      <Bullets items={[
        "A parent or guardian should enrol children under 13 and manage their child profiles.",
        "Trainers and staff use children’s information only to teach, assess and support them.",
        "We show student projects, names or photos on our website or social media only with permission from the student and, for children, a parent.",
        "We teach safe and responsible use of AI tools and the internet as part of our courses.",
      ]} />
    </>,
  },
  {
    id: "data-retention",
    title: "How long we keep information",
    content: <>
      <p>We keep enrolment, attendance, result and fee records for as long as we need them to run courses, issue and verify certificates, and keep proper accounts. Enquiries and demo bookings are kept for as long as needed to respond and follow up. When we no longer need information, we delete it or make it anonymous. You can ask us to delete information sooner, as explained below.</p>
    </>,
  },
  {
    id: "data-security",
    title: "How we protect information",
    content: <>
      <Bullets items={[
        "Passwords are stored as secure hashes, never in plain text.",
        "The website uses an encrypted HTTPS connection.",
        "Portal access is limited by role, and trainers see only their own courses.",
        "Password reset codes expire after a few minutes and can be used only once.",
      ]} />
      <p>No system is completely secure. Please keep your password private, and contact us straight away if you think your account has been misused.</p>
    </>,
  },
  {
    id: "your-rights",
    title: "Your rights and choices",
    content: <>
      <p>You can contact us at any time to:</p>
      <Bullets items={[
        "Get a copy of the information we hold about you or your child.",
        "Correct information that is inaccurate. Parents can update child profiles in their account.",
        "Delete your account or information, unless we must keep certain records such as fee payments.",
        "Stop receiving our newsletter.",
      ]} />
      <p>We will respond as soon as we can, and may first need to confirm your identity.</p>
    </>,
  },
  {
    id: "policy-changes",
    title: "Changes to this policy",
    content: <p>We may update this policy as our courses, classes or website change. The “Last updated” date at the top shows the current version, and we will let account holders know about any important change.</p>,
  },
  {
    id: "contact",
    title: "Contact us",
    content: <>
      <p>For any question about this privacy policy or your information, contact us:</p>
      <ContactDetails />
      <p>Please also read our <SiteLink href="/terms">terms and conditions</SiteLink>.</p>
    </>,
  },
];

export default function Page() {
  return <LegalPage tone="privacy" artLabel="Your data, protected" icon="shield" eyebrow="Privacy policy" title="Privacy Policy" updated={legalUpdated} readingTime={7}
    intro="How Time Global Academy collects, uses and protects the information of students, parents and visitors, for our online and Karachi campus classes."
    highlights={highlights} sections={sections}
    closing={{ title: "Questions about your information?", text: "Our team is happy to explain how we handle your data, or help you view, correct or delete it." }}
    related={{ href: "/terms", icon: "document", title: "Terms and Conditions", text: "Enrolment, class formats, fees and conduct rules." }} />;
}
