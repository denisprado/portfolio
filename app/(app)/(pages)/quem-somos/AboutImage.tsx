import Image from "next/image";

export const AboutImage = () => {
	return (
		<Image
			src="/images/logo-quem-somos.svg"
			alt="Platô Development"
			width={860}
			height={157}
			priority
			className="w-full max-w-xl h-auto object-contain"
		/>
	);
};
