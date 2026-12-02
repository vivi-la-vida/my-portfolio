import type { Metadata } from "next";
import { PortfolioImage } from "@/components/portfolio/PortfolioImage";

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
    <div className="section-2">
      <div className="cf-hero-section-2">
        <div className="cf-1140px-wrapper">
          <div className="cf-hero-image-contain">
            <PortfolioImage
              src="https://cdn.prod.website-files.com/67097c8973b17c9359b39d03/6712dbe6c47755a6db0097df_IMG_1391.JPG"
              loading="eager"
              sizes="(max-width: 2536px) 100vw, 2536px"
              alt=""
              srcSet="https://cdn.prod.website-files.com/67097c8973b17c9359b39d03/6712dbe6c47755a6db0097df_IMG_1391-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8973b17c9359b39d03/6712dbe6c47755a6db0097df_IMG_1391-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8973b17c9359b39d03/6712dbe6c47755a6db0097df_IMG_1391-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8973b17c9359b39d03/6712dbe6c47755a6db0097df_IMG_1391-p-1600.jpg 1600w, https://cdn.prod.website-files.com/67097c8973b17c9359b39d03/6712dbe6c47755a6db0097df_IMG_1391-p-2000.jpg 2000w, https://cdn.prod.website-files.com/67097c8973b17c9359b39d03/6712dbe6c47755a6db0097df_IMG_1391.JPG 2536w"
              className="cf-hero-main-image"
            />
          </div>
          <div className="cf-left-info-wrapper">
            <div className="cf-top-left-contain">
              <h1 className="cf-58px-heading">
                {"I want to create fun things in an impactful way"}
              </h1>
            </div>
          </div>
          <div className="cf-right-info-wrapper">
            <div className="cf-bottom-right-container">
              <div className="cf-bio-text">
                {
                  "Hi! I'm Vivianna Mo, a game designer, interaction designer, and multimedia artist based in Boston, MA and Durham, NC."
                }
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="wrapper center">
        <div className="wrapper-info about">
          <div className="wrap-content">
            <h2 className="heading-10">{"About Me"}</h2>
            <div className="div-block-16">
              <p className="paragraph-3">
                {
                  "People often ask me what exactly is Interactive Media Arts, and I usually tell them \"coding and art\", but that is just the simple explanation. During my time as an undergraduate student at New York University, I've created spaghetti bridges, coded interactive games, designed 3D models, projection mapped Unreal environments, soldered electronics, and more. While I've explored so many different areas of \"interactive media\", I'm focusing more on creating virtual interactions, but I'm always ready to learn and explore new ways of how to combine technical with creative. Now, as a graduate student at Duke University, I'm learning more about game design and development. I hope to take this knowledge to extend gaming beyond entertainment. "
                }
                <br />
                {
                  "When I have the time outside of school hours I find myself journaling, exploring new places, or playing couch co-op and cozy/open-world video games."
                }
                <br />
                {
                  "For more documentation and other works I have done, you can check my WordPress blog "
                }
                <a href="https://wp.nyu.edu/viviannamo/" target="_blank">
                  {"here"}
                </a>
                {
                  ". If you have any questions, please don't hesitate to contact me!"
                }
                <br />
                {"Thank you for stopping by ✌️"}
                <br />
                <br />
              </p>
              <PortfolioImage
                src="https://cdn.prod.website-files.com/67097c8973b17c9359b39d03/6712ce054d5a992f5ef02f2c_signature.png"
                width="149"
                alt=""
                sizes="149px"
                srcSet="https://cdn.prod.website-files.com/67097c8973b17c9359b39d03/6712ce054d5a992f5ef02f2c_signature-p-500.png 500w, https://cdn.prod.website-files.com/67097c8973b17c9359b39d03/6712ce054d5a992f5ef02f2c_signature-p-800.png 800w, https://cdn.prod.website-files.com/67097c8973b17c9359b39d03/6712ce054d5a992f5ef02f2c_signature.png 1070w"
                className="signature"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
