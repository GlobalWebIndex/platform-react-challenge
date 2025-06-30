interface ImageProps {
  src: string;
  alt: string;
  onClick?: () => void;
  className?: string;
  width?: number;
  height?: number;
}

export const Image = ({
  src,
  alt,
  onClick,
  className = '',
  width,
  height,
}: ImageProps) => (
  <div
    onClick={onClick}
    className="cursor-pointer overflow-hidden rounded-lg bg-gray-100 hover:shadow-lg transition"
  >
    <img
      src={src}
      alt={alt}
      role="img"
      className={`w-full h-48 object-cover rounded-md shadow ${className}`}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
    />
  </div>
);
