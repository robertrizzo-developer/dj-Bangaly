interface LightboxProps {
  src: string
  onClose: () => void
}

const Lightbox = ({ src, onClose }: LightboxProps) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-6 md:p-8"
      onClick={onClose}
    >
      <img
        src={src}
        alt=""
        loading="eager"
        decoding="async"
        className="max-h-[85dvh] max-w-full object-contain sm:max-h-[88dvh] md:max-h-[90dvh]"
      />
    </div>
  )
}

export default Lightbox
