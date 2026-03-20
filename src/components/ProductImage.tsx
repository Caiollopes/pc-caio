interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function ProductImage({ src, alt, className = "" }: ProductImageProps) {
  return (
    <div className={`flex items-center justify-center  ${className}`}>
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-contain rounded-md"
      />
    </div>
  );
}
