import { getMixcloudEmbedUrl } from "../../utils/mixcloud"

type MixcloudPlayerProps = {
  feedPath: string
  title: string
}

const MixcloudPlayer = ({ feedPath, title }: MixcloudPlayerProps) => {
  const src = getMixcloudEmbedUrl(feedPath)

  return (
    <iframe
      width="100%"
      height="80"
      src={src}
      title={title}
      className="h-20 w-full border-0 sm:h-20"
      loading="lazy"
      allow="encrypted-media; fullscreen; autoplay; idle-detection; speaker-selection; web-share;"
    />
  )
}

export default MixcloudPlayer
