import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    experimental: {
        serverActions: {
            bodySizeLimit: '100mb',
        }
    },
    typescript: {
        ignoreBuildErrors: true,
    },
    images: {
        unoptimized: true,
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'y79wjktazmfvnncg.public.blob.vercel-storage.com',
                pathname: '/**',
            },
        ],
    },
};

export default nextConfig;
