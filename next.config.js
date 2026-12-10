import { withPayload } from '@payloadcms/next/withPayload'

/** @type {import('next').NextConfig} */
const nextConfig = {
	images: {
		qualities: [75, 80, 90],
		remotePatterns: [
			{ protocol: 'https', hostname: 'images.unsplash.com' },
			{ protocol: 'https', hostname: 'platodevelopment.s3.us-east-2.amazonaws.com' },
		],
	},
	reactStrictMode: true,

}

export default withPayload(nextConfig)