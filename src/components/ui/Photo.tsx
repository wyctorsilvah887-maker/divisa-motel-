import Image from "next/image";
import type { Photo as PhotoType } from "@/content/images";

type Props = {
  photo: PhotoType;
  sizes: string;
  /** CSS aspect-ratio, e.g. "4/5". Omit when the parent controls the height. */
  ratio?: string;
  priority?: boolean;
  className?: string;
  /** Adds the slow hover zoom when an ancestor has the `group` class. */
  zoom?: boolean;
};

/** Graded, lazy-loaded photograph that fills its box without layout shift. */
export function Photo({ photo, sizes, ratio, priority, className = "", zoom }: Props) {
  return (
    <div
      className={`photo ${zoom ? "zoom" : ""} ${className}`}
      style={ratio ? { aspectRatio: ratio } : undefined}
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
        style={{ objectPosition: photo.focus }}
      />
    </div>
  );
}
