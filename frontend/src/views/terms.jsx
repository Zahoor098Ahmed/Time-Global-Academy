import { SiteSetting } from "../ContentContext.jsx";
import { SiteLink } from "../interactions.jsx";
import { legalUpdated } from "../seo.js";
import { Bullets, Callout, ContactDetails, InfoCards, LegalPage } from "./legal.jsx";

const highlights = [
  { icon: "monitor", title: "Learn online or on campus", text: "Choose live online classes or in-person classes at our Karachi campus when you enrol." },
  { icon: "wallet", title: "Clear, flexible fees", text: "Fees are shown on each course page, and many courses can be paid in instalments." },
  { icon: "shield", title: "Safe, respectful classes", text: "Clear conduct rules keep every class welcoming, online and in person." },
  { icon: "bulb", title: "Your projects stay yours", text: "Students own what they build. We share their work only with permission." },
];

const sections = [
  {
    id: "about-these-terms",
    title: "About these terms",
    content: <>
      <p>These terms and conditions apply when you use the <strong><SiteSetting name="name" /></strong> website, create a student or parent account, book a free demo class, or enrol in one of our AI, coding, robotics or digital skills courses, whether online or at our Karachi campus.</p>
      <p>By enrolling or using a portal, you agree to these terms. When a parent or guardian enrols a child, they agree on the child’s behalf and help the child follow them.</p>
    </>,
  },
  {
    id: "admissions-and-enrolment",
    title: "Admissions and enrolment",
    content: <Bullets items={[
      "Submitting an enrolment request does not guarantee a place. Your enrolment is confirmed when the academy confirms it in your portal or contacts you.",
      "We may contact you before confirming to discuss the course level, class format or timing that suits the student best.",
      "A parent or guardian must enrol students under 13, and is responsible for the information provided for the child.",
      "Please provide accurate details and keep your phone number and email address up to date, so you receive class updates.",
    ]} />,
  },
  {
    id: "online-and-campus-classes",
    title: "Online and campus classes",
    content: <>
      <p>Many courses are offered in two formats. Each course page shows the formats available, and you choose one when you enrol. Students join a batch for their chosen format. To switch formats, contact the academy. Switching depends on space in the other batch.</p>
      <InfoCards items={[
        { icon: "monitor", title: "Live online classes", text: "Students need a suitable device, a stable internet connection and a quiet place to learn. Class links are for the enrolled student only and must not be shared. Classes may not be recorded without permission." },
        { icon: "pin", title: "Karachi campus classes", text: "Students should arrive on time, follow campus and lab safety rules, and handle equipment with care. Parents are responsible for travel to and from the campus." },
      ]} />
    </>,
  },
  {
    id: "schedules-and-changes",
    title: "Schedules, missed classes and changes",
    content: <>
      <p>Class days and times are shown in the student portal. Occasionally we may need to change a schedule, trainer, batch or room, or move a class online, for example because of public holidays, weather, trainer availability or low numbers in a batch. We will tell you as early as possible and offer a suitable alternative where we can.</p>
      <p>If a student misses a class, contact the academy and we will help them catch up on the work they missed.</p>
    </>,
  },
  {
    id: "fees-and-payments",
    title: "Fees and payments",
    content: <>
      <Bullets items={[
        "Course fees are listed on each course page and confirmed at admission.",
        "Many courses can be paid in instalments, with dates agreed at admission.",
        "Payments recorded by the academy appear in the student or parent portal. Please keep your payment receipts.",
        "Refunds, transfers to a later batch and fee adjustments follow the terms agreed at admission. Please contact the academy to discuss your situation.",
        "If fees remain unpaid after the agreed date, the academy may pause access to classes until the account is settled.",
      ]} />
      <Callout icon="wallet" title="Need help with fees?">Sibling discounts and a limited number of scholarships may be available each term. Ask our admissions team for details.</Callout>
    </>,
  },
  {
    id: "conduct-and-safety",
    title: "Student conduct and safety",
    content: <>
      <p>We want every class to be safe, respectful and focused on learning. Students must not:</p>
      <Bullets items={[
        "Bully, harass or exclude other students, or behave disrespectfully towards trainers or staff.",
        "Share another student’s personal information, photos or work without permission.",
        "Misuse AI tools, devices, campus equipment or the internet during class.",
        "Submit someone else’s work, or AI-generated work, as their own without saying so.",
      ]} />
      <p>After serious or repeated misconduct, we may remove a student from a class or course. Where possible, we will discuss it with the parent or guardian first.</p>
    </>,
  },
  {
    id: "portal-accounts",
    title: "Portal accounts",
    content: <p>Keep your password private and do not share your account. You are responsible for activity on your account, so tell us straight away if you think someone else has used it. We may suspend an account that is misused or used to disrupt classes.</p>,
  },
  {
    id: "course-materials-and-student-work",
    title: "Course materials and student work",
    content: <>
      <p>Lessons, slides, worksheets, videos and other course materials belong to the academy or its licensors. Students may use them for their own learning, but may not copy, sell or publish them.</p>
      <p>Students own the projects they create during their course. We may feature student projects, names or class photos on our website or social media only with the student’s permission and, for children, a parent’s permission.</p>
    </>,
  },
  {
    id: "results-and-certificates",
    title: "Results and certificates",
    content: <p>Students who complete their course and final project receive a certificate. Results and certificates reflect the work submitted and the trainer’s assessment. Course progress, marks and results are shown in the student and parent portals.</p>,
  },
  {
    id: "our-responsibility",
    title: "Our responsibility",
    content: <p>We teach with care and keep course information on this website accurate, but we cannot guarantee particular grades, admissions or job outcomes from a course. We are not responsible for services we do not control, such as video meeting platforms, internet providers or third-party AI tools used in class. Nothing in these terms limits any rights you have under the law.</p>,
  },
  {
    id: "privacy",
    title: "Privacy",
    content: <p>Our <SiteLink href="/privacy">privacy policy</SiteLink> explains how we collect, use and protect the information of students, parents and website visitors.</p>,
  },
  {
    id: "changes-to-these-terms",
    title: "Changes to these terms",
    content: <p>We may update these terms from time to time. The “Last updated” date at the top shows the current version. The terms in place when you enrolled apply to that course, unless a change is required for safety or by law.</p>,
  },
  {
    id: "contact",
    title: "Contact us",
    content: <>
      <p>If you have a question about these terms, please get in touch:</p>
      <ContactDetails />
    </>,
  },
];

export default function Page() {
  return <LegalPage tone="terms" artLabel="Clear rules, fair classes" icon="document" eyebrow="Terms and conditions" title="Terms and Conditions" updated={legalUpdated} readingTime={6}
    intro="The terms that apply to enrolment, live online and Karachi campus classes, fees, conduct and portal accounts at Time Global Academy."
    highlights={highlights} sections={sections}
    closing={{ title: "Have a question before you enrol?", text: "Our admissions team can help with courses, class formats, timings and fees." }}
    related={{ href: "/privacy", icon: "shield", title: "Privacy Policy", text: "How we collect, use and protect your information." }} />;
}
