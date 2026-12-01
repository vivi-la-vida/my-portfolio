import type { Metadata } from "next";

import { ArtworkGallery } from "./components/ArtworkGallery";

export const metadata: Metadata = {
  title: "Vivianna Mo | For Fun",
  openGraph: {
    title: "Vivianna Mo | For Fun",
  },
  twitter: {
    title: "Vivianna Mo | For Fun",
  },
};

export default function ForFunPage() {
  return (
    <header id="blog-header-2" className="uui-section_blog02 portfolio-for-fun">
      <div className="uui-page-padding">
        <div className="uui-container-large">
          <div className="uui-padding-vertical-xhuge">
            <div className="uui-text-align-center">
              <div className="uui-max-width-large align-center">
                <div className="uui-heading-subheading">{"For Fun 🛸"}</div>
                <h2 className="uui-heading-large">{"Side Quests & Extras"}</h2>
                <div className="uui-space-small" />
                <div className="uui-text-size-large">
                  {
                    "Fun projects that I've made as an experiment or as part of the learning process (also some hobby works such as bullet journaling and painting)"
                  }
                </div>
              </div>
              <div className="div-block-28">
                <ArtworkGallery />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
