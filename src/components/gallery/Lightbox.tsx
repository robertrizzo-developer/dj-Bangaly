interface LightboxProps {
  src: string
  onClose: () => void
}

const Lightbox = ({ src, onClose }: LightboxProps) => {
  return (
    <div
      className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <img src={src} alt="" className="max-h-[90vh] max-w-[90vw] object-contain" />
    </div>
  )
}

export default Lightbox
