import type { Metadata } from "next";
import { PortfolioImage } from "@/components/portfolio/PortfolioImage";
import { ProjectLayout } from "../components/ProjectLayout";

export const metadata: Metadata = {
  title: "Vivianna Portfolio",
};

export default function CookOffChaosPage() {
  return (
    <ProjectLayout
      title="Cook-Off Chaos"
      summary="A board game where you play as a chef to collect ingredients and cook-off!"
      details={
        <>
          <h4 className="project-tools-heading">{"tools"}</h4>
          <p className="efi-paragraph-2">
            {"Canva, Fusion360, Fabrication (laser cutting, 3D printing)"}
          </p>
          <h4 className="project-tools-heading">{"Role"}</h4>
          <p className="efi-paragraph-2">{"Graphic Designer, Game Designer"}</p>
          <h4 className="project-tools-heading">{"TIMELINE"}</h4>
          <p className="efi-paragraph-2">{"February 2024 - May 2024"}</p>
        </>
      }
      hero={
        <PortfolioImage
          src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671314751ca3d103681f1f29_Cook-Off_Chaos_2024-Jun-19_08-29-57PM-000_CustomizedView1263522598_jpg.jpg"
          loading="lazy"
          width="4000"
          alt=""
          sizes="100vw"
          srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671314751ca3d103681f1f29_Cook-Off_Chaos_2024-Jun-19_08-29-57PM-000_CustomizedView1263522598_jpg-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671314751ca3d103681f1f29_Cook-Off_Chaos_2024-Jun-19_08-29-57PM-000_CustomizedView1263522598_jpg-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671314751ca3d103681f1f29_Cook-Off_Chaos_2024-Jun-19_08-29-57PM-000_CustomizedView1263522598_jpg-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671314751ca3d103681f1f29_Cook-Off_Chaos_2024-Jun-19_08-29-57PM-000_CustomizedView1263522598_jpg-p-1600.jpg 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671314751ca3d103681f1f29_Cook-Off_Chaos_2024-Jun-19_08-29-57PM-000_CustomizedView1263522598_jpg.jpg 1920w"
          className="image-11"
        />
      }
    >
      <section className="section-4">
        <div>
          <div className="rich-text-block w-richtext">
            <p>
              {
                "In Cook-Off Chaos, players immerse themselves in the bustling atmosphere of a kitchen as they compete to be the first to serve three mouthwatering dishes. Players select a character card representing a chef with a unique specialty and players take turns to draw player cards, roll the dice to move around the board and attack or defend themselves from other players’ attacks. Throughout their turns and amidst the chaos, players have to collect ingredients, cook dishes and serve them to win the game!"
              }
              <br />
            </p>
            <p>
              {
                "Cook-Off Chaos is a three-person semester long project where we designed our own board game from scratch. It was an iterative process of user testing and incorporating new game elements or removing based on the user feedback. My role consisted of designing all the visual aspects, such as the board, cards, character pieces, etc."
              }
            </p>
            <p>
              {"For presentation and pitch of the game, click "}
              <a
                href={
                  "https://www.canva.com/design/DAGDgKUQefg/RpaXYAVFWj6HFE1HCy2H4A/view?utm_content=DAGDgKUQefg&utm_campaign=designshare&utm_medium=link&utm_source=editor"
                }
              >
                {"here"}
              </a>
              {"."}
            </p>
          </div>
        </div>
        <div>
          <div className="rich-text-block w-richtext">
            <p>
              <strong>{"Learning Outcomes"}</strong>
            </p>
            <p>
              {
                "- Playtesting goes a long way! It's important to gather feedback from players to create a fun experience."
              }
            </p>
            <p>
              {
                "- Rules are crucial to a game, but creating a concise, understandable rulebook is a long process that also needs a lot of player feedback."
              }
            </p>
            <p>
              {
                "- Iterating through multiple designs-- from the box, to cards, to the board. Design is an ongoing process."
              }
            </p>
            <p>{"‍"}</p>
            <figure className="w-richtext-align-center w-richtext-figure-type-image">
              <div>
                <PortfolioImage
                  alt=""
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9d52f173fcb0c511e3de_671aee4611542774d24fd30b_DSCF2171-1.jpeg"
                  loading="lazy"
                />
              </div>
              <figcaption>{"User testing the final version"}</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="section-3">
        <div className="w-layout-blockcontainer container-6 w-container">
          <div className="w-dyn-list">
            <div role="list" className="w-dyn-items w-row">
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aed105af1656d8b323c10_DSCF2132-1.JPG"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aed105af1656d8b323c10_DSCF2132-1-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aed105af1656d8b323c10_DSCF2132-1-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aed105af1656d8b323c10_DSCF2132-1-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aed105af1656d8b323c10_DSCF2132-1-p-1600.jpg 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aed105af1656d8b323c10_DSCF2132-1-p-2000.jpg 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aed105af1656d8b323c10_DSCF2132-1-p-2600.jpg 2600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aed105af1656d8b323c10_DSCF2132-1-p-3200.jpg 3200w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aed105af1656d8b323c10_DSCF2132-1.JPG 7228w"
                  className="image-13"
                />
              </div>
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aee46cf5cd1949e9a0723_DSCF2133.jpg"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aee46cf5cd1949e9a0723_DSCF2133-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aee46cf5cd1949e9a0723_DSCF2133-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aee46cf5cd1949e9a0723_DSCF2133-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aee46cf5cd1949e9a0723_DSCF2133-p-1600.jpg 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aee46cf5cd1949e9a0723_DSCF2133-p-2000.jpg 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aee46cf5cd1949e9a0723_DSCF2133-p-2600.jpg 2600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aee46cf5cd1949e9a0723_DSCF2133-p-3200.jpg 3200w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aee46cf5cd1949e9a0723_DSCF2133.jpg 3864w"
                  className="image-13"
                />
              </div>
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aee70c3cf67c13d8cde3a_Cook-Off_Chaos_2024-Jun-19_08-40-46PM-000_CustomizedView4958853566_jpg.jpg"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aee70c3cf67c13d8cde3a_Cook-Off_Chaos_2024-Jun-19_08-40-46PM-000_CustomizedView4958853566_jpg-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aee70c3cf67c13d8cde3a_Cook-Off_Chaos_2024-Jun-19_08-40-46PM-000_CustomizedView4958853566_jpg-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aee70c3cf67c13d8cde3a_Cook-Off_Chaos_2024-Jun-19_08-40-46PM-000_CustomizedView4958853566_jpg-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aee70c3cf67c13d8cde3a_Cook-Off_Chaos_2024-Jun-19_08-40-46PM-000_CustomizedView4958853566_jpg-p-1600.jpg 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aee70c3cf67c13d8cde3a_Cook-Off_Chaos_2024-Jun-19_08-40-46PM-000_CustomizedView4958853566_jpg.jpg 1920w"
                  className="image-13"
                />
              </div>
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aee7072f4064d587c4c24_Cook-Off_Chaos_2024-Jun-19_09-32-09PM-000_CustomizedView8193926661_jpg.jpg"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aee7072f4064d587c4c24_Cook-Off_Chaos_2024-Jun-19_09-32-09PM-000_CustomizedView8193926661_jpg-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aee7072f4064d587c4c24_Cook-Off_Chaos_2024-Jun-19_09-32-09PM-000_CustomizedView8193926661_jpg-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aee7072f4064d587c4c24_Cook-Off_Chaos_2024-Jun-19_09-32-09PM-000_CustomizedView8193926661_jpg-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aee7072f4064d587c4c24_Cook-Off_Chaos_2024-Jun-19_09-32-09PM-000_CustomizedView8193926661_jpg-p-1600.jpg 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aee7072f4064d587c4c24_Cook-Off_Chaos_2024-Jun-19_09-32-09PM-000_CustomizedView8193926661_jpg.jpg 1920w"
                  className="image-13"
                />
              </div>
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeeb67ebb338ce8261e03_20240314_194049.jpg"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeeb67ebb338ce8261e03_20240314_194049-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeeb67ebb338ce8261e03_20240314_194049-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeeb67ebb338ce8261e03_20240314_194049-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeeb67ebb338ce8261e03_20240314_194049-p-1600.jpg 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeeb67ebb338ce8261e03_20240314_194049-p-2000.jpg 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeeb67ebb338ce8261e03_20240314_194049-p-2600.jpg 2600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeeb67ebb338ce8261e03_20240314_194049-p-3200.jpg 3200w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeeb67ebb338ce8261e03_20240314_194049.jpg 4032w"
                  className="image-13"
                />
              </div>
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeec5493430b048c60530_20240314_195327.jpg"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeec5493430b048c60530_20240314_195327-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeec5493430b048c60530_20240314_195327-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeec5493430b048c60530_20240314_195327-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeec5493430b048c60530_20240314_195327-p-1600.jpg 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeec5493430b048c60530_20240314_195327-p-2000.jpg 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeec5493430b048c60530_20240314_195327-p-2600.jpg 2600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeec5493430b048c60530_20240314_195327-p-3200.jpg 3200w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeec5493430b048c60530_20240314_195327.jpg 4032w"
                  className="image-13"
                />
              </div>
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeeb7a16bb824dd15e2ca_20240314_194522.jpg"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeeb7a16bb824dd15e2ca_20240314_194522-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeeb7a16bb824dd15e2ca_20240314_194522-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeeb7a16bb824dd15e2ca_20240314_194522-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeeb7a16bb824dd15e2ca_20240314_194522-p-1600.jpg 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeeb7a16bb824dd15e2ca_20240314_194522-p-2000.jpg 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeeb7a16bb824dd15e2ca_20240314_194522-p-2600.jpg 2600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeeb7a16bb824dd15e2ca_20240314_194522-p-3200.jpg 3200w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeeb7a16bb824dd15e2ca_20240314_194522.jpg 4032w"
                  className="image-13"
                />
              </div>
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeeb7681ad9abc3fd588f_IMG_2076.JPG"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeeb7681ad9abc3fd588f_IMG_2076-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeeb7681ad9abc3fd588f_IMG_2076-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeeb7681ad9abc3fd588f_IMG_2076-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeeb7681ad9abc3fd588f_IMG_2076-p-1600.jpg 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeeb7681ad9abc3fd588f_IMG_2076-p-2000.jpg 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeeb7681ad9abc3fd588f_IMG_2076-p-2600.jpg 2600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeeb7681ad9abc3fd588f_IMG_2076-p-3200.jpg 3200w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeeb7681ad9abc3fd588f_IMG_2076.JPG 5472w"
                  className="image-13"
                />
              </div>
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeeb8eb784ac29d620799_IMG_2078.JPG"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeeb8eb784ac29d620799_IMG_2078-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeeb8eb784ac29d620799_IMG_2078-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeeb8eb784ac29d620799_IMG_2078-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeeb8eb784ac29d620799_IMG_2078-p-1600.jpg 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeeb8eb784ac29d620799_IMG_2078-p-2000.jpg 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeeb8eb784ac29d620799_IMG_2078-p-2600.jpg 2600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeeb8eb784ac29d620799_IMG_2078-p-3200.jpg 3200w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeeb8eb784ac29d620799_IMG_2078.JPG 5472w"
                  className="image-13"
                />
              </div>
            </div>
            <div className="empty-state w-dyn-hide w-dyn-empty" />
          </div>
        </div>
      </section>
      <div>
        <div className="w-dyn-bind-empty w-video w-embed" />
      </div>
    </ProjectLayout>
  );
}
