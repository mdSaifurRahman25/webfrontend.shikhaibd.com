import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import WebAdminPortalApp from "@/components/admin/WebAdminPortalApp";
import { isMatchingAdminPortalSlug } from "@/lib/adminPortal";

export const metadata: Metadata = {
  title: "ShikhaiBD Private Web CMS",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

async function AdminPortalGate({
  params,
}: {
  params: Promise<{ portal: string }>;
}) {
  const { portal } = await params;
  if (!isMatchingAdminPortalSlug(portal)) {
    notFound();
  }
  return <WebAdminPortalApp portalSlug={portal} />;
}

export default function SecretAdminPortalPage({
  params,
}: {
  params: Promise<{ portal: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-950 p-10">
          <div className="mx-auto max-w-4xl space-y-4">
            <div className="h-12 w-60 animate-pulse rounded-2xl bg-slate-800" />
            <div className="h-64 w-full animate-pulse rounded-2xl bg-slate-900" />
          </div>
        </div>
      }
    >
      <AdminPortalGate params={params} />
    </Suspense>
  );
}
