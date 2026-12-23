import Link from "next/link";
import Image from "next/image";
import { MapPin, ArrowRight } from "lucide-react";
import type { AuthorProfile } from "@/types/author.types";

interface AuthorBioCardProps {
  author: AuthorProfile;
  compact?: boolean;
}

export default function AuthorBioCard({
  author,
  compact = false,
}: AuthorBioCardProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition hover:border-indigo-400/30">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-white/15">
          <Image
            src={author.image}
            alt={author.name}
            fill
            sizes="80px"
            className="object-cover"
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-bold text-white">{author.name}</h3>
            <span className="text-xs text-zinc-400">({author.banglaName})</span>
          </div>
          <p className="mt-0.5 text-sm font-medium text-indigo-300">
            {author.role}
          </p>
          <p className="mt-1 inline-flex items-center gap-1 text-xs text-zinc-400">
            <MapPin className="h-3.5 w-3.5 text-cyan-400" />
            {author.location}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-zinc-300">
            {author.shortBio}
          </p>

          {!compact && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {author.expertise.slice(0, 4).map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-zinc-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          )}

          <Link
            href={`/authors/${author.slug}`}
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-cyan-200"
          >
            View Full Profile &amp; Credentials
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
