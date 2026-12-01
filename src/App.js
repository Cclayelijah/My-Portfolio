import React from "react";
import "./App.css";

const projects = [
  ["Saratoga Mattresses Partner Portal","partner.saratogamattresses.com","Affiliate management","Referral codes, commission tracking, automated PDF marketing materials, role-based access and Stripe Connect integration.","Next.js|TypeScript|Supabase|PostgreSQL|Stripe"],
  ["DamnCash","damncash.com","Financial dashboard","Revenue tracking with daily earnings goals, historical sales analytics, downloadable reports and account management.","JavaScript|HTML|CSS|Supabase"],
  ["Saratoga PC Builder","saratogapcbuilder.com","E-commerce","Custom PC ordering with a multi-step configuration form, budget-based component selection and Stripe integration.","Next.js|TypeScript|Tailwind CSS|Stripe"],
  ["Triple Web Tech","triplewebtech.com","Agency website","Conversion-focused agency website showcasing web development, branding and marketing services with lead generation workflows.",""],
  ["BrosToday","brostoday.com","Fitness application","Pushup training program with a simple interface, progress charts and competitive leaderboards.","Python|Django"],
  ["HIPOS Technology","hipostech.com","B2B website","Corporate website for an international contract manufacturer, featuring service catalogs, educational content and quote requests.",""],
  ["Saratoga Chairs","saratogachairs.com","Retail website","Furniture retail website showcasing seating products and connecting prospective customers with the business.",""],
  ["Velanah","velanah.com","E-commerce & education","Combines physical product sales with personal development courses inspired by Adlerian psychology.",""],
  ["OctaChop","octachop.com","Rhythm game","Browser-based rhythm game with a custom algorithm for generating beatmaps from songs on demand.","JavaScript|Next.js|p5.js"],
  ["Milestone Keep","milestonekeep.com","Fintech","Startup investment infrastructure designed around milestone-governed capital releases, founder verification, investor dashboards, audit trails and multi-factor authentication.","Next.js|TypeScript|Supabase"],
  ["Cold Call Flex","coldcallflex.com","Sales platform","Multi-tenant CRM and sales engagement platform designed for outbound calling, campaigns, prospecting, lead tracking and role-based organization management.","Next.js|TypeScript|Supabase|shadcn/ui"],
  ["LyricPot","","Mobile application","Cross-platform Mandarin learning through music, interactive lyrics and offline-first data synchronization.","React Native|Expo|WatermelonDB|Supabase"],
  ["K-Pop.io","k-pop.io","Collectible game","Full-stack K-pop collectible gacha and rhythm game with a custom web scraper for idol data.","React|TypeScript|Node.js|Express|GraphQL|TypeORM"]
];
const skills = [
  ["Frontend","React, Next.js, Vite, TypeScript, JavaScript, React Native, Swift"],
  ["Backend & data","Java / Spring Boot, Node.js, Python / Django, Go / Chi, C# / .NET, PostgreSQL, MySQL, Supabase, Prisma, TypeORM"],
  ["Architecture & delivery","Systems design, REST, GraphQL, OAuth, Kafka Connect, Docker Compose, Git, CI/CD, unit testing, security"],
  ["Product & collaboration","Prompt engineering, UI/UX, Figma, technical documentation, Scrum, Jira"]
];
function External({href,children,className}) {return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>;}
function Project({project,index}) {
  const [name,domain,category,description,stack]=project;
  return <article className="project"><div className="project-top"><span className="project-number">{String(index+1).padStart(2,"0")}</span><span className="category">{category}</span></div><h3>{name}</h3><p>{description}</p>{stack && <div className="tags">{stack.split("|").map(s=><span key={s}>{s}</span>)}</div>}<div className="project-bottom">{domain?<External href={"https://"+domain}>{domain} <span aria-hidden="true">↗</span></External>:<span className="muted">Mobile app · In development</span>}</div></article>;
}
function App() {
 return <div className="site"><a className="skip" href="#main">Skip to content</a><header className="header"><div className="shell nav"><a className="brand" href="#top"><span className="monogram">EC</span> Elijah Cannon</a><nav aria-label="Main navigation"><a href="#projects">Projects</a><a href="#skills">Skills</a><a href="#contact">Contact</a></nav><a className="nav-resume" href={process.env.PUBLIC_URL+"/CannonResume.pdf"} target="_blank" rel="noopener noreferrer">Résumé ↗</a></div></header>
 <main id="main" className="shell"><section className="hero" id="top"><div><p className="eyebrow">SOFTWARE ENGINEER II / FULL-STACK</p><h1>I build software<br/>that solves <em>real problems.</em></h1><p className="intro">Full-stack software engineer with five years of professional experience building enterprise systems, web applications and developer tools.</p><div className="actions"><a className="primary" href="#projects">Explore my work <span aria-hidden="true">↓</span></a><a className="secondary" href="#contact">Get in touch</a><External className="github" href="https://github.com/Cclayelijah">GitHub ↗</External></div></div><aside className="profile"><img src={process.env.PUBLIC_URL+"/images/profile%20pic.jpg"} alt="Elijah Cannon" width="240" height="240"/><div><strong>Elijah Cannon</strong><span>Software Engineer II</span><span>SF Bay Area, CA</span></div></aside></section>
 <div className="metrics"><div><strong>5 years</strong><span>Professional experience</span></div><div><strong>13</strong><span>Portfolio projects</span></div><div><strong>Gold &amp; Silver</strong><span>O.C. Tanner awards</span></div></div>
 <section id="projects" className="section"><p className="eyebrow">01 / SELECTED WORK</p><h2>Projects</h2><p className="section-intro">From business applications and fintech infrastructure to mobile apps and games.</p><div className="group-title"><h3>Completed projects</h3><span>08 projects</span></div><div className="project-grid">{projects.slice(0,8).map((p,i)=><Project key={p[0]} project={p} index={i}/>)}</div><div className="group-title ongoing"><h3>In development</h3><span>05 projects</span></div><div className="project-grid">{projects.slice(8).map((p,i)=><Project key={p[0]} project={p} index={i+8}/>)}</div></section>
 
 <section className="section" id="skills"><p className="eyebrow">02 / TOOLKIT</p><h2>Technical expertise</h2><div className="skill-grid">{skills.map(([name,value])=><article key={name}><h3>{name}</h3><p>{value}</p></article>)}</div></section>
 <section className="section contact" id="contact"><p className="eyebrow">03 / CONTACT</p><h2>Let's build something.</h2><p>Available to discuss engineering roles and software projects.</p><div className="actions"><a className="primary" href="mailto:cclayelijah@gmail.com">Email me ↗</a><External className="secondary" href="https://github.com/Cclayelijah">GitHub ↗</External><a className="secondary" href={process.env.PUBLIC_URL+"/CannonResume.pdf"} target="_blank" rel="noopener noreferrer">View résumé ↗</a></div></section></main><footer className="shell footer"><span>© {new Date().getFullYear()} Elijah Cannon</span><a href="#top">Back to top ↑</a></footer></div>;
}
export default App;
