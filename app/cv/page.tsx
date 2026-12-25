import Image from "next/image";
import Link from "next/link";
import portrait from "@/app/portrait.webp";
import type { Metadata } from "next";
import {
  contact,
  experience,
  products,
  work,
  technologies,
  socialLinks,
  experienceStartYear,
} from "@/data/portfolio";
import { openGraphDefaults } from "@/data/seo";
import { DynamicYear } from "@/components/dynamic-year";
import styles from "./cv.module.css";
import { PrintButton } from "./print-button";

export const metadata: Metadata = {
  title: { absolute: "Thein Marma CV | WordPress Developer & SaaS Builder" },
  description:
    "Thein Marma’s curriculum vitae: WordPress development experience, SaaS products, selected client projects, and technical skills.",
  alternates: { canonical: "/cv/" },
  openGraph: {
    ...openGraphDefaults,
    type: "profile",
    url: "/cv/",
    firstName: "Thein",
    lastName: "Marma",
  },
};

const responsibilities = [
  [
    "Develop and customize WordPress websites on a project basis for agency clients.",
    "Build responsive layouts and implement custom functionality to meet project requirements.",
    "Maintain client websites and deliver ongoing website improvements.",
  ],
  [
    "Developed and maintained WordPress websites for client projects.",
    "Built responsive Elementor layouts and implemented custom PHP and JavaScript functionality.",
    "Integrated WooCommerce functionality and improved website performance.",
  ],
  [
    "Contributed to WordPress website development and client projects at a UK-based Shopify Plus agency.",
    "Worked remotely within an agency team to deliver website development work.",
  ],
];

export default function CVPage() {
  return (
    <main className={styles.canvas} aria-label="Thein Marma curriculum vitae">
      <article className={styles.sheet} aria-label="Curriculum vitae">
        <div className={styles.identity}>
          <div className={styles.identityActions}>
          <Link href="/" className={styles.backLink} aria-label="Back to home" title="Back to home">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="m15 6-6 6 6 6" stroke="currentColor" strokeWidth="2.5" />
            </svg>
          </Link>
          <Image
            src={portrait}
            alt="Thein Marma"
            width={64}
            height={64}
            sizes="64px"
            loading="eager"
            className={styles.portrait}
          />
          </div>
          <div>
            <h1 className={styles.name}>Thein Marma</h1>
            <p>WordPress Developer | SaaS Builder | Building Whatisdue &amp; aaine</p>
          </div>
        </div>
        <section className={styles.row} aria-labelledby="cv-about">
          <h2 id="cv-about">About me</h2>
          <address className={styles.contact}>
            <span>Dhaka, Bangladesh</span>
            <span>Working worldwide</span>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <a href={`mailto:${contact.alternateEmail}`}>
              {contact.alternateEmail}
            </a>
            <div className={styles.links}>
              {socialLinks.map((link) => (
                <a key={link.name} href={link.href}>
                  {link.name}
                </a>
              ))}
              <a href={contact.upwork}>Upwork</a>
            </div>
          </address>
          <div className={styles.copy}>
            <p>
              I’m a WordPress developer and SaaS builder with{" "}
              <DynamicYear
                initialYear={new Date().getFullYear()}
                since={experienceStartYear}
              />
              + years of experience working with agencies, businesses, and
              direct clients. I’ve built 100+ websites across different
              industries, focusing on websites that are functional, easy to
              manage, and built to last.
            </p>
            <p>
              My work spans responsive layouts, WordPress customization, custom
              PHP and JavaScript functionality, WooCommerce integrations,
              maintenance, and performance improvements.
            </p>
            <p>
              Alongside client work, I build my own software products. I’m
              currently building Whatisdue and aaine, turning practical problems
              into useful tools for freelancers and legal professionals.
            </p>
          </div>
        </section>
        <section className={styles.section} aria-labelledby="cv-experience">
          {experience.map((job, i) => (
            <div className={styles.row} key={job.team}>
              {i === 0 ? <h2 id="cv-experience">Work experience</h2> : <div />}
              <div className={styles.detail}>
                <h3>{job.team.split(" · ")[0]}</h3>
                <p>{job.role}</p>
                <p>{job.team.split(" · ")[1]}</p>
                <p className={styles.date}>{job.dates}</p>
              </div>
              <ul className={styles.responsibilities}>
                {responsibilities[i].map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>
        <section className={styles.section} aria-labelledby="cv-products">
          {products.map((product, i) => (
            <div className={styles.row} key={product.title}>
              {i === 0 ? <h2 id="cv-products">Own products</h2> : <div />}
              <div className={styles.detail}>
                <h3>{product.title}</h3>
                <p>SaaS product</p>
                <a href={product.href}>
                  {product.href.replace("https://", "")}
                </a>
              </div>
              <div className={styles.copy}>
                <h3>{product.subtitle}</h3>
                {product.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
            </div>
          ))}
        </section>
        <section className={styles.section} aria-labelledby="cv-projects">
          {work.map((project, i) => (
            <div className={styles.row} key={project.title}>
              {i === 0 ? <h2 id="cv-projects">Selected work</h2> : <div />}
              <div className={styles.detail}>
                <h3>{project.title}</h3>
                <p>{project.subtitle}</p>
                <a href={project.href}>View website</a>
              </div>
              <div className={styles.copy}>
                {project.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
            </div>
          ))}
        </section>
        <section className={styles.wideRow} aria-labelledby="cv-education">
          <h2 id="cv-education">Education</h2>
          <div className={styles.education}>
            <div className={styles.copy}>
              <h3>
                <strong>Dhaka College, Dhaka</strong>{" "}
                <span className={styles.educationDivider}>|</span> BBA —
                Accounting
              </h3>
              <p>2020 – 2025 · CGPA 2.81</p>
            </div>
            <div className={styles.copy}>
              <h3>
                <strong>Bandarban Cantonment Public School &amp; College</strong>{" "}
                <span className={styles.educationDivider}>|</span> H.S.C —
                Business Studies
              </h3>
              <p>2017 – 2019 · GPA 3.92</p>
            </div>
          </div>
        </section>
        <section className={styles.wideRow} aria-labelledby="cv-skills">
          <h2 id="cv-skills">Skills</h2>
          <div className={styles.skills}>
            {[...technologies, {
              category: "SEO & Analytics",
              items: "On-page SEO, Off-page SEO, Technical SEO, Google Search Console, Google Analytics, Google Tag Manager",
            }, {
              category: "Email Marketing",
              items: "Email Newsletters, Transactional Emails, Email Automation",
            }].map((group) => (
              <div key={group.category}>
                <h3>{group.category}</h3>
                <p>{group.items.split(", ").join(" | ")}</p>
              </div>
            ))}
          </div>
        </section>
        <section className={styles.wideRow} aria-labelledby="cv-highlights">
          <h2 id="cv-highlights">Highlights</h2>
          <div className={styles.copy}>
            <p>
              100+ websites built for clients across home services, insurance,
              finance, therapy, coaching, printing, and other industries.
            </p>
            <p>
              Experience across full-time agency roles, freelance collaboration,
              direct client projects, and independently built SaaS products.
            </p>
            <p>
              I enjoy both sides of development: creating something useful for a
              client and building a product from scratch. My focus is on
              practical functionality, manageable websites, and continued
              learning through modern web technologies.
            </p>
          </div>
        </section>
      </article>
      <PrintButton />
    </main>
  );
}
