import { CmsImage, CmsText, HeroImage, SiteSetting, useContent } from '../ContentContext';
import { Copy, SiteLink } from '../preferences';
import './home-hero.css';

const faces = [
  ['home-852172da0a', 'photo-1494790108377-be9c29b29330-80.jpg'],
  ['home-56952eb020', 'photo-1507003211169-0a1dd7228f2d-80.jpg'],
  ['home-956ba9df99', 'photo-1544005313-94ddf0286df2-80.jpg'],
  ['home-c89b297a74', 'photo-1500648767791-00dcc994a43e-80.jpg'],
];

const features = [
  ['home-4469b0e9a8', 'Expert trainers', 'Learn from working engineers and designers.', 'M3 7l9-4 9 4-9 4-9-4z M6 9v6c3 3 9 3 12 0V9 M21 8v6'],
  ['home-148ad184fe', 'Hands-on projects', 'Build something in every course.', 'm8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18'],
  ['home-b3e4eb01f1', 'Certificates', 'Earn a verifiable certificate on completion.', 'M6 3h12v14H6z M9 7h6m-6 4h6m-5 6-1 4 3-1 3 1-1-4'],
  ['home-2634a3e7f3', 'Live small-group classes', 'Get feedback as you learn.', 'M15 20v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2m18 0v-2a4 4 0 0 0-3-4m-5 5a4 4 0 1 0-8 0 M9 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6m7 0a3 3 0 0 0 0-6'],
];

export default function HomeHero() {
  const { courses } = useContent();
  const aiCourse = courses.find(course => course.category === 'AI Tools' && course.featured) ||
    courses.find(course => course.category === 'AI Tools');
  return <section className="academy-hero" aria-labelledby="academy-hero-title">
    <div className="academy-hero-inner">
      <div className="academy-hero-stage">
        <div className="academy-hero-photo">
          <HeroImage alt="A student wearing headphones and learning on a laptop" width="1536" height="1024" fetchPriority="high" />
        </div>
        <div className="academy-hero-copy">
          <p className="academy-hero-eyebrow"><Copy ur="ٹائم گلوبل ٹیک کا منصوبہ"><SiteSetting name="heroEyebrow" /></Copy></p>
          <h1 id="academy-hero-title">
            <Copy ur="اے آئی اور نئی ٹیکنالوجیز"><SiteSetting name="heroTitle" /></Copy>{' '}
            <span><Copy ur="آسان انداز میں سیکھیں"><SiteSetting name="heroAccent" /></Copy></span>
          </h1>
          <p className="academy-hero-description">
            <Copy ur="بچوں اور طلبہ کے لیے اے آئی، کوڈنگ، روبوٹکس اور ڈیجیٹل اسکلز کی عملی کلاسز۔ کراچی کیمپس میں۔"><SiteSetting name="heroDescription" /></Copy>
          </p>
          <div className="academy-hero-actions">
            <SiteLink href="/courses" className="academy-hero-primary"><Copy ur="کورسز دیکھیں">Explore Courses</Copy> <span aria-hidden="true">→</span></SiteLink>
            <SiteLink href="/admissions?type=demo" className="academy-hero-secondary"><Copy ur="مفت ڈیمو کلاس">Book a Free Demo</Copy></SiteLink>
          </div>
          <div className="academy-hero-community">
            <div className="academy-hero-faces" aria-hidden="true">
              {faces.map(([id, image]) => <CmsImage key={id} id={id} src={'/images/' + image} alt="" width="32" height="32" />)}
            </div>
            <p><strong><SiteSetting name="studentsTrained" />+</strong> families already learning with us</p>
          </div>
        </div>
        <div className="academy-hero-overlays">
          <div className="academy-hero-note academy-hero-certificate">
            <span aria-hidden="true"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l4 4L19 6" /></svg></span>
            <div>
              <strong><CmsText id="home-cd434c4389">Certificate included</CmsText></strong>
              <p><CmsText id="home-bcbd9c69ff">Verifiable on completion</CmsText></p>
            </div>
          </div>
          {aiCourse && <SiteLink className="academy-hero-note academy-hero-course" href={'/courses/' + aiCourse.id}>
            <span aria-hidden="true"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7m-8 0h8v8" /></svg></span>
            <div><p>Featured AI course</p><strong>{aiCourse.title}</strong></div>
          </SiteLink>}
        </div>
      </div>
      <ul className="academy-hero-benefits">
        {features.map(([id, title, description, path]) => <li key={id}>
          <span className="academy-hero-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={path} /></svg></span>
          <div><strong><CmsText id={id}>{title}</CmsText></strong><p>{description}</p></div>
        </li>)}
      </ul>
    </div>
  </section>;
}
