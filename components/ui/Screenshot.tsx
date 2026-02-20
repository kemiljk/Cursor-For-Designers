import { cn } from "@/lib/utils";
import { ImageIcon } from "lucide-react";

interface ScreenshotProps {
  src?: string;
  alt: string;
  caption?: string;
  aspectRatio?: "video" | "square" | "wide" | "auto";
  className?: string;
}

const aspectRatioClasses = {
  video: "aspect-video",
  square: "aspect-square",
  wide: "aspect-[21/9]",
  auto: "",
};

export function Screenshot({
  src,
  alt,
  caption,
  aspectRatio = "video",
  className,
}: ScreenshotProps) {
  const hasImage = src && src.length > 0;

  return (
    <figure className={cn("my-8", className)}>
      <div
        className={cn(
          "relative rounded-xl overflow-hidden",
          "border border-text-muted/10",
          "shadow-lg shadow-text-primary/5",
          aspectRatioClasses[aspectRatio]
        )}
      >
        {hasImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={alt}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="absolute inset-0 bg-bg-secondary flex flex-col items-center justify-center gap-3">
            <div className="w-16 h-16 rounded-full bg-text-muted/10 flex items-center justify-center">
              <ImageIcon className="w-8 h-8 text-text-muted" />
            </div>
            <span className="text-text-muted text-sm font-medium">{alt}</span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-3 text-center text-sm text-text-secondary">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

interface AnnotatedScreenshotProps extends ScreenshotProps {
  annotations?: Array<{
    x: number;
    y: number;
    label: string;
    number?: number;
  }>;
}

export function AnnotatedScreenshot({
  annotations = [],
  ...props
}: AnnotatedScreenshotProps) {
  return (
    <figure className={cn("my-8", props.className)}>
      <div className="relative">
        <Screenshot {...props} className="my-0" />
        {annotations.map((annotation, index) => (
          <div
            key={index}
            className="absolute"
            style={{ left: `${annotation.x}%`, top: `${annotation.y}%` }}
          >
            <div className="relative group">
              <div
                className={cn(
                  "w-6 h-6 rounded-full bg-accent-primary text-white",
                  "flex items-center justify-center text-xs font-bold",
                  "shadow-lg cursor-pointer",
                  "transform -translate-x-1/2 -translate-y-1/2"
                )}
              >
                {annotation.number ?? index + 1}
              </div>
              <div
                className={cn(
                  "absolute left-1/2 top-full mt-2 -translate-x-1/2",
                  "px-3 py-1.5 rounded-lg bg-text-primary text-white text-xs",
                  "whitespace-nowrap opacity-0 group-hover:opacity-100",
                  "transition-opacity duration-200 pointer-events-none",
                  "shadow-lg"
                )}
              >
                {annotation.label}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 border-4 border-transparent border-b-text-primary" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </figure>
  );
}
