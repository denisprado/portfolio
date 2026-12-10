import { motion } from "framer-motion";
import Image from "next/image";
import React from "react";

const LOGO_HOME_WIDTH = 168;
const LOGO_HOME_HEIGHT = 31;
const LOGO_FULL_WIDTH = 840;
const LOGO_FULL_HEIGHT = 156;
const LOGO_HEIGHT = 40;
const SMALL_LOGO_WIDTH = 40;

interface LogoProps {
	isImagePage?: boolean;
	isHovered?: boolean;
}

export const LogoHeader = ({ isImagePage = false, isHovered = false }: LogoProps) => {
	if (isImagePage) {
		return (
			<div className="relative flex items-center w-36 sm:w-44 md:w-[200px] h-[40px]">
				<Image
					src="/images/logo-home.svg"
					width={LOGO_HOME_WIDTH}
					height={LOGO_HOME_HEIGHT}
					alt="Platô Development"
					priority
					className="w-full h-auto"
					sizes="(max-width: 640px) 144px, (max-width: 768px) 176px, 200px"
				/>
			</div>
		);
	}

	return (
		<div className="relative flex items-center w-[40px] h-[40px]">
			<motion.div
				className="absolute inset-0 flex items-center justify-center"
				initial={false}
				animate={{
					opacity: isHovered ? 0 : 1,
					scale: isHovered ? 0.92 : 1,
				}}
				transition={{ duration: 0.25, ease: "easeOut" }}
			>
				<Image
					src="/images/logo-signal.svg"
					width={SMALL_LOGO_WIDTH}
					height={LOGO_HEIGHT}
					alt="Platô Development"
					className="w-10 h-10 object-contain"
					sizes="40px"
				/>
			</motion.div>

			<motion.div
				aria-hidden="true"
				className="pointer-events-none hidden md:flex items-center absolute left-0 top-1/2 -translate-y-1/2 w-[180px] origin-left"
				initial={false}
				animate={{
					opacity: isHovered ? 1 : 0,
					scale: isHovered ? 1 : 0.95,
				}}
				transition={{ duration: 0.25, ease: "easeOut" }}
			>
				<Image
					src="/images/logo-quem-somos.svg"
					width={LOGO_FULL_WIDTH}
					height={LOGO_FULL_HEIGHT}
					alt=""
					className="w-full h-auto"
					sizes="180px"
				/>
			</motion.div>
		</div>
	);
};
