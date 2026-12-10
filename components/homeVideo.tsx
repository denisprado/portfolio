'use client'

import classNames from "classnames";
import { Pause, Play } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

interface HomeHeroMediaProps {
	src: string;
	poster: string;
	playbackRate?: number;
}

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(callback: () => void) {
	const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
	mediaQuery.addEventListener("change", callback);
	return () => mediaQuery.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
	return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getReducedMotionServerSnapshot() {
	return true;
}

export default function HomeHeroMedia({
	src,
	poster,
	playbackRate = 0.4,
}: HomeHeroMediaProps) {
	const videoRef = useRef<HTMLVideoElement | null>(null);
	const hasAnnouncedReadyRef = useRef(false);
	const [isVideoReady, setIsVideoReady] = useState(false);
	const [isPaused, setIsPaused] = useState(false);
	const prefersReducedMotion = useSyncExternalStore(
		subscribeReducedMotion,
		getReducedMotionSnapshot,
		getReducedMotionServerSnapshot
	);

	useEffect(() => {
		if (videoRef.current) {
			videoRef.current.playbackRate = playbackRate;
		}
	}, [playbackRate, prefersReducedMotion]);

	const handleReady = () => {
		if (hasAnnouncedReadyRef.current) {
			return;
		}
		hasAnnouncedReadyRef.current = true;
		if (videoRef.current) {
			videoRef.current.playbackRate = playbackRate;
		}
		setIsVideoReady(true);
	};

	const togglePlayback = () => {
		const video = videoRef.current;
		if (!video) return;

		if (video.paused) {
			video.play().catch(() => {});
			setIsPaused(false);
		} else {
			video.pause();
			setIsPaused(true);
		}
	};

	const showVideo = !prefersReducedMotion;

	return (
		<>
			<div className="absolute inset-0 bg-primary" />
			<Image
				src={poster}
				alt=""
				fill
				priority
				sizes="100vw"
				className={classNames(
					"absolute inset-0 object-cover transition-opacity duration-500",
					{
						"opacity-100": !showVideo || !isVideoReady,
						"opacity-0": showVideo && isVideoReady,
					}
				)}
			/>
			{showVideo && (
				<video
					ref={videoRef}
					autoPlay
					muted
					loop
					playsInline
					aria-hidden="true"
					className={classNames(
						"absolute inset-0 size-full object-cover transition-opacity duration-700",
						{
							"opacity-0": !isVideoReady,
							"opacity-100": isVideoReady,
						}
					)}
					onCanPlay={handleReady}
					onLoadedData={handleReady}
					poster={poster}
				>
					<source src={src} type="video/mp4" />
				</video>
			)}
			<div className="pointer-events-none absolute inset-0 bg-black/45" />
			<div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-primary via-primary/80 to-transparent" />

			{showVideo && isVideoReady && (
				<button
					type="button"
					onClick={togglePlayback}
					aria-label={isPaused ? "Reproduzir vídeo de fundo" : "Pausar vídeo de fundo"}
					className="fixed bottom-4 right-4 z-30 inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full border border-white/60 bg-primary/80 text-white backdrop-blur-sm transition-colors hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
				>
					{isPaused ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
				</button>
			)}
		</>
	);
}
