export type MediaKind = "photo" | "video";

export type MediaItem = {
  kind: MediaKind;
  url: string;
  thumb?: string;
};

export type Delivery = "none" | "single" | "each";

export function deliveryMode(count: number): Delivery {
  if (count <= 0) return "none";
  if (count === 1) return "single";
  return "each";
}

export function mediaFilename(baseName: string, index: number, total: number, ext: string): string {
  if (total <= 1) return `${baseName}.${ext}`;
  return `${baseName}_${String(index + 1).padStart(2, "0")}.${ext}`;
}

export function preferMedia(current: MediaItem[], next: MediaItem[]): MediaItem[] {
  if (!next.length) return current;
  if (!current.length || next.length > current.length) return withPoster(next, current);
  const nextVideo = next.some((item) => item.kind === "video");
  const currentVideo = current.some((item) => item.kind === "video");
  if (nextVideo && !currentVideo && next.length >= current.length) return withPoster(next, current);
  if (currentVideo && !nextVideo) return withPoster(current, next);
  if (current.length === 1 && current[0]?.kind === "video" && !current[0].thumb) return withPoster(current, next);
  return current;
}

function withPoster(primary: MediaItem[], extra: MediaItem[]): MediaItem[] {
  const video = primary.length === 1 ? primary[0] : undefined;
  if (video?.kind !== "video" || video.thumb) return primary;
  const poster = extra.find((item) => item.kind === "video" && item.thumb)?.thumb
    ?? extra.find((item) => item.thumb)?.thumb
    ?? extra.find((item) => item.kind === "photo")?.url;
  return poster ? [{ ...video, thumb: poster }] : primary;
}

export function describeMedia(items: Pick<MediaItem, "kind">[]): string {
  const photos = items.filter((item) => item.kind === "photo").length;
  const videos = items.filter((item) => item.kind === "video").length;
  const parts: string[] = [];
  if (photos) parts.push(`${photos} 張相片`);
  if (videos) parts.push(`${videos} 條影片`);
  return parts.join("、");
}
