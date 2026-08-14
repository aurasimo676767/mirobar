import Image from "next/image";
import siteConfig from "@/config/site.config";
import LinkButton from "@/components/LinkButton";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center px-5 py-12 sm:py-16">
      <div className="w-full max-w-sm flex flex-col items-center gap-6">
        {siteConfig.logo && (
          <div
            className="w-24 h-24 rounded-full overflow-hidden border-2"
            style={{ borderColor: "var(--accent)" }}
          >
            <Image
              src={siteConfig.logo}
              alt={siteConfig.name}
              width={96}
              height={96}
              className="object-cover w-full h-full"
            />
          </div>
        )}

        <div className="text-center">
          <h1 className="text-2xl font-bold text-white">{siteConfig.name}</h1>
          {siteConfig.tagline && (
            <p className="text-white/60 mt-1">{siteConfig.tagline}</p>
          )}
        </div>

        <div className="w-full flex flex-col gap-3 mt-4">
          {siteConfig.links.map((link) => (
            <LinkButton key={link.id} link={link} />
          ))}
        </div>
      </div>
    </main>
  );
}
