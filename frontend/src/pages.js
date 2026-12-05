import { lazy } from "react";

const View0 = lazy(() => import("./views/about.jsx"));
const View1 = lazy(() => import("./views/admissions.jsx"));
const View2 = lazy(() => import("./views/admissions_type_demo.jsx"));
const View3 = lazy(() => import("./views/ai-tools.jsx"));
const View4 = lazy(() => import("./views/blog.jsx"));
const View5 = lazy(() => import("./views/blog_ai-homework-honestly.jsx"));
const View6 = lazy(() => import("./views/blog_ai-jobs-for-teens.jsx"));
const View7 = lazy(() => import("./views/blog_robotics-first-robot.jsx"));
const View8 = lazy(() => import("./views/blog_safe-ai-for-kids.jsx"));
const View9 = lazy(() => import("./views/blog_screen-time-that-works.jsx"));
const View10 = lazy(() => import("./views/blog_what-is-a-prompt.jsx"));
const View11 = lazy(() => import("./views/contact.jsx"));
const View12 = lazy(() => import("./views/courses.jsx"));
const View13 = lazy(() => import("./views/courses_ai-explorers-chatgpt.jsx"));
const View14 = lazy(() => import("./views/courses_ai-video-creator-lab.jsx"));
const View15 = lazy(() => import("./views/courses_app-makers-build-launch.jsx"));
const View16 = lazy(() => import("./views/courses_canva-ai-design-studio.jsx"));
const View17 = lazy(() => import("./views/courses_creative-ai-midjourney.jsx"));
const View18 = lazy(() => import("./views/courses_cyber-smart-kids.jsx"));
const View19 = lazy(() => import("./views/courses_data-ai-foundations.jsx"));
const View20 = lazy(() => import("./views/courses_freelance-launchpad-ai.jsx"));
const View21 = lazy(() => import("./views/courses_junior-coders-scratch.jsx"));
const View22 = lazy(() => import("./views/courses_python-playground-teens.jsx"));
const View23 = lazy(() => import("./views/courses_robotics-lab-first-bot.jsx"));
const View24 = lazy(() => import("./views/courses_web-wizards-html-css-js.jsx"));
const View25 = lazy(() => import("./views/events.jsx"));
const View26 = lazy(() => import("./views/home.jsx"));
const View27 = lazy(() => import("./views/kids-zone.jsx"));
const View28 = lazy(() => import("./views/parents.jsx"));
const View29 = lazy(() => import("./views/technologies.jsx"));

export const pages = {
  "/about": { View: View0, title: "About — Time Global Academy" },
  "/admissions": { View: View1, title: "Admissions — Time Global Academy" },
  "/admissions?type=demo": { View: View2, title: "Admissions — Time Global Academy" },
  "/ai-tools": { View: View3, title: "AI tools we teach — Time Global Academy" },
  "/blog": { View: View4, title: "Blog — Time Global Academy" },
  "/blog/ai-homework-honestly": { View: View5, title: "ai homework honestly — Time Global Academy Blog" },
  "/blog/ai-jobs-for-teens": { View: View6, title: "ai jobs for teens — Time Global Academy Blog" },
  "/blog/robotics-first-robot": { View: View7, title: "robotics first robot — Time Global Academy Blog" },
  "/blog/safe-ai-for-kids": { View: View8, title: "safe ai for kids — Time Global Academy Blog" },
  "/blog/screen-time-that-works": { View: View9, title: "screen time that works — Time Global Academy Blog" },
  "/blog/what-is-a-prompt": { View: View10, title: "what is a prompt — Time Global Academy Blog" },
  "/contact": { View: View11, title: "Contact — Time Global Academy" },
  "/courses": { View: View12, title: "Courses — Time Global Academy" },
  "/courses/ai-explorers-chatgpt": { View: View13, title: "ai explorers chatgpt — Time Global Academy" },
  "/courses/ai-video-creator-lab": { View: View14, title: "ai video creator lab — Time Global Academy" },
  "/courses/app-makers-build-launch": { View: View15, title: "app makers build launch — Time Global Academy" },
  "/courses/canva-ai-design-studio": { View: View16, title: "canva ai design studio — Time Global Academy" },
  "/courses/creative-ai-midjourney": { View: View17, title: "creative ai midjourney — Time Global Academy" },
  "/courses/cyber-smart-kids": { View: View18, title: "cyber smart kids — Time Global Academy" },
  "/courses/data-ai-foundations": { View: View19, title: "data ai foundations — Time Global Academy" },
  "/courses/freelance-launchpad-ai": { View: View20, title: "freelance launchpad ai — Time Global Academy" },
  "/courses/junior-coders-scratch": { View: View21, title: "junior coders scratch — Time Global Academy" },
  "/courses/python-playground-teens": { View: View22, title: "python playground teens — Time Global Academy" },
  "/courses/robotics-lab-first-bot": { View: View23, title: "robotics lab first bot — Time Global Academy" },
  "/courses/web-wizards-html-css-js": { View: View24, title: "web wizards html css js — Time Global Academy" },
  "/events": { View: View25, title: "Events & camps — Time Global Academy" },
  "/": { View: View26, title: "Time Global Academy — Learn AI & New Technologies the Smart Way" },
  "/kids-zone": { View: View27, title: "Kids Zone — Time Global Academy" },
  "/parents": { View: View28, title: "For parents — Time Global Academy" },
  "/technologies": { View: View29, title: "New technologies explained — Time Global Academy" },
};
