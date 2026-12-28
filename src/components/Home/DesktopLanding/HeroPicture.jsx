/**
 * Imagen hero compartida (LCP): brazo completo con el rayo en AVIF/WebP,
 * eager + fetchPriority.
 */
const HeroPicture = ({ sizes, imgClassName }) => (
  <picture className="contents">
    <source
      type="image/avif"
      srcSet="/images/hero/herologo-640.avif 640w, /images/hero/herologo-960.avif 960w, /images/hero/herologo-1264.avif 1264w"
      sizes={sizes}
    />
    <img
      src="/images/hero/herologo-960.webp"
      srcSet="/images/hero/herologo-640.webp 640w, /images/hero/herologo-960.webp 960w, /images/hero/herologo-1264.webp 1264w"
      sizes={sizes}
      alt=""
      draggable={false}
      loading="eager"
      fetchPriority="high"
      decoding="async"
      width="1264"
      height="1264"
      className={imgClassName}
    />
  </picture>
);

export default HeroPicture;
