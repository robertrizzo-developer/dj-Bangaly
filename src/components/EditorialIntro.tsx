import { editorialIntroImages } from "../brollop_portfolio/images"
import { useLanguage } from "../i18n/useLanguage"
import { pageContainer, sectionYCompact } from "../layout/patterns"
import { Reveal } from "./Reveal"

const imgWrap = "relative w-full overflow-hidden bg-neutral-100"
const imgClass =
  "h-full w-full object-cover min-h-[14rem] sm:min-h-[16rem] md:min-h-[18rem] lg:min-h-[20rem] xl:min-h-[22rem]"

const EditorialIntro = () => {
  const { t } = useLanguage()
  const [a, b, c, d] = editorialIntroImages

  return (
    <section className={`bg-white text-neutral-900 ${sectionYCompact}`}>
      <div className={pageContainer}>
        <Reveal className="mb-10 text-center sm:mb-12 md:mb-14 lg:mb-16">
          <h2 className="text-3xl font-light leading-tight tracking-wide sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl">
            {t("editorial.line1")}
            <br />
            {t("editorial.line2")}
            <br />
            {t("editorial.line3")}
          </h2>
        </Reveal>

        <div className="flex flex-col items-center gap-10 sm:gap-12 md:gap-14 lg:gap-16">
          <Reveal className="w-full">
            <div className="grid w-full grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2 md:grid-rows-[1fr_1fr_auto] md:gap-5 lg:gap-6">
              {a ? (
                <div
                  className={`${imgWrap} md:row-span-2 md:min-h-[min(85vw,36rem)] lg:min-h-[40rem]`}
                >
                  <img
                    src={a}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className={`${imgClass} aspect-[4/5] md:aspect-auto md:min-h-full`}
                  />
                </div>
              ) : null}
              {b ? (
                <div className={imgWrap}>
                  <img
                    src={b}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className={`${imgClass} aspect-[4/5] sm:aspect-[3/4]`}
                  />
                </div>
              ) : null}
              {c ? (
                <div className={imgWrap}>
                  <img
                    src={c}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className={`${imgClass} aspect-[4/5] sm:aspect-[3/4]`}
                  />
                </div>
              ) : null}
              {d ? (
                <div className={`${imgWrap} md:col-span-2`}>
                  <img
                    src={d}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className={`${imgClass} aspect-[21/9] sm:aspect-[2/1] md:aspect-[21/9] md:min-h-[14rem] lg:min-h-[16rem]`}
                  />
                </div>
              ) : null}
            </div>
          </Reveal>

          <Reveal className="mx-auto w-full max-w-prose px-1 sm:px-0">
            <p className="text-center text-base leading-relaxed text-neutral-600 sm:text-lg md:text-lg lg:text-xl">
              {t("editorial.body")}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default EditorialIntro
