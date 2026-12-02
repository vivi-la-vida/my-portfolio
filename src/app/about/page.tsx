import type { Metadata } from "next";
import { PortfolioImage } from "@/components/portfolio/PortfolioImage";
import { TapedPortraitNotes } from "@/components/TapedPortraitNotes";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "Vivianna Mo | About",
  openGraph: {
    title: "Vivianna Mo | About",
  },
  twitter: {
    title: "Vivianna Mo | About",
  },
};

export default function AboutPage() {
  return (
    <div className={styles.about}>
      <h1 className={styles.slogan}>
        I want to create fun things in an <span>impactful way</span>
      </h1>
      <TapedPortraitNotes />
      <article className={styles.letter} aria-labelledby="about-bio">
        <div className={styles.stamp} aria-hidden="true">♡</div>
        <h2 id="about-bio">About Me</h2>
        <div className={styles.letterBody}>
          <p>
            {
              "Hi! I'm Vivianna Mo, a game designer, interaction designer, and multimedia artist based in Boston, MA and Durham, NC."
            }
          </p>
          <p>
            {
              "People often ask me what exactly is Interactive Media Arts, and I usually tell them \"coding and art\", but that is just the simple explanation. During my time as an undergraduate student at New York University, I've created spaghetti bridges, coded interactive games, designed 3D models, projection mapped Unreal environments, soldered electronics, and more. While I've explored so many different areas of \"interactive media\", I'm focusing more on creating virtual interactions, but I'm always ready to learn and explore new ways of how to combine technical with creative. Now, as a graduate student at Duke University, I'm learning more about game design and development. I hope to take this knowledge to extend gaming beyond entertainment. "
            }
          </p>
          <p>
            {
              "When I have the time outside of school hours I find myself journaling, exploring new places, or playing couch co-op and cozy/open-world video games."
            }
          </p>
          <p>
            {
              "For more documentation and other works I have done, you can check my WordPress blog "
            }
            <a href="https://wp.nyu.edu/viviannamo/" target="_blank" rel="noopener noreferrer">
              {"here"}
            </a>
            {
              ". If you have any questions, please don't hesitate to contact me!"
            }
          </p>
          <p>Thank you for stopping by ✌️</p>
          <PortfolioImage
            src="https://cdn.prod.website-files.com/67097c8973b17c9359b39d03/6712ce054d5a992f5ef02f2c_signature.png"
            width="149"
            alt=""
            sizes="149px"
            srcSet="https://cdn.prod.website-files.com/67097c8973b17c9359b39d03/6712ce054d5a992f5ef02f2c_signature-p-500.png 500w, https://cdn.prod.website-files.com/67097c8973b17c9359b39d03/6712ce054d5a992f5ef02f2c_signature-p-800.png 800w, https://cdn.prod.website-files.com/67097c8973b17c9359b39d03/6712ce054d5a992f5ef02f2c_signature.png 1070w"
            className={styles.signature}
          />
        </div>
      </article>
    </div>
  );
}
