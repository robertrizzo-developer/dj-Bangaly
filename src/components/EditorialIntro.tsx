import { editorialIntroImages } from "../brollop_portfolio/images"
import { useLanguage } from "../i18n/useLanguage"
import { pageContainer, sectionYCompact } from "../layout/patterns"
import { Reveal } from "./Reveal"

const imgWrap = "relative w-full overflow-hidden bg-kp-wash"
const imgClass =
  "h-full w-full object-cover min-h-[14rem] sm:min-h-[16rem] md:min-h-[18rem] lg:min-h-[20rem] xl:min-h-[22rem]"

const EditorialIntro = () => {
  const { t } = useLanguage()
  const [a, b, c, d] = editorialIntroImages

  return (
    <section className={`bg-kp-page text-kp-body ${sectionYCompact}`}>
      <div className={pageContainer}>
        <Reveal className="w-full">
          {/** Quote vertical spacing + horizontal padding; width & font → src/index.css `.editorial-quote:not(.testimonial-quote)` */}
          <div className="flex justify-center px-4 py-16 sm:px-6 sm:py-20 md:py-24 lg:py-28">
            <blockquote className="editorial-signature-quote">
              {t("editorial.headline")}
            </blockquote>
          </div>
        </Reveal>

        <Reveal className="mb-10 text-center sm:mb-12 md:mb-14 lg:mb-16">
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-kp-muted sm:max-w-3xl sm:text-lg md:text-lg lg:text-xl">
            {t("editorial.body")}
          </p>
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
                <div
                  className={`${imgWrap} md:col-span-2 aspect-[4/6] overflow-hidden`}
                >
                  <img
                    src={d}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : null}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default EditorialIntro
