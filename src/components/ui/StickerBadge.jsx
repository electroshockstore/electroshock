const StickerBadge = ({ children, className = '' }) => {
  return (
    <span className={`sticker-badge ${className}`}>
      <span className="sticker-badge__face">{children}</span>
    </span>
  );
};

export default StickerBadge;
