import Image from "next/image";

export default function HalftoneImage({
  src,
  alt,
  position = "center center",
}) {
  return (
    <div className="detail-halftone">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="detail-halftone-image"
        style={{
          objectPosition: position,
        }}
      />

      <div className="detail-halftone-pattern" />

      <div className="detail-halftone-softness" />
    </div>
  );
}