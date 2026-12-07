import type { NextConfig } from "next";

// episode thumbnails come from Greenroom's storage
const greenroom = new URL(process.env.GREENROOM_SUPABASE_URL ?? "https://xicotmlkhvfuixrbnjdo.supabase.co");

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: greenroom.protocol.replace(":", "") as "https" | "http", hostname: greenroom.hostname, port: greenroom.port, pathname: "/storage/v1/object/public/**" }],
  },
};

export default nextConfig;
