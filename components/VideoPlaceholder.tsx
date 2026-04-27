// VideoPlaceholder · 3 modos según las props que recibe:
//   - `src` (mp4 local) → renderiza <video> con autoplay si se pide
//   - `youtubeId` → renderiza embed de YouTube (legacy)
//   - sin nada → placeholder negro con play icon (loading state visual)
// Los videos hero/datos-duros viven en /public/bluai-assets/ como mp4.

type Props = {
  aspect?: string;
  className?: string;
  youtubeId?: string;
  src?: string;
  poster?: string;
  autoplay?: boolean;
  title?: string;
};

export default function VideoPlaceholder({
  aspect = "16 / 9",
  className = "",
  youtubeId,
  src,
  poster,
  autoplay = false,
  title = "Video",
}: Props) {
  if (src) {
    return (
      <div
        className={`relative w-full overflow-hidden rounded-[18px] bg-black ${className}`}
        style={{ aspectRatio: aspect }}
      >
        <video
          src={src}
          poster={poster}
          title={title}
          autoPlay={autoplay}
          muted={autoplay}
          loop={autoplay}
          playsInline
          controls={!autoplay}
          preload="metadata"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
    );
  }

  if (youtubeId) {
    const params = new URLSearchParams({
      rel: "0",
      modestbranding: "1",
      playsinline: "1",
    });
    if (autoplay) {
      params.set("autoplay", "1");
      params.set("mute", "1");
      params.set("loop", "1");
      params.set("playlist", youtubeId);
      params.set("controls", "0");
    }
    return (
      <div
        className={`relative w-full overflow-hidden rounded-[18px] bg-black ${className}`}
        style={{ aspectRatio: aspect }}
      >
        <iframe
          src={`https://www.youtube.com/embed/${youtubeId}?${params.toString()}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      aria-label="Reproducir video"
      className={`group relative flex w-full items-center justify-center overflow-hidden rounded-[18px] bg-black ${className}`}
      style={{ aspectRatio: aspect }}
    >
      <span className="flex h-20 w-20 items-center justify-center rounded-full bg-alert/10 transition group-hover:bg-alert/20 sm:h-24 sm:w-24">
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="ml-1 h-10 w-10 text-alert sm:h-12 sm:w-12"
        >
          <path d="M8 5v14l11-7z" />
        </svg>
      </span>
    </button>
  );
}
