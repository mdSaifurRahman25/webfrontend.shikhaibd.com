const DEFAULT_ADMIN_PORTAL_SLUG = "md-saifur-rahman";

export function getAdminPortalSlug(): string {
  const raw =
    process.env.ADMIN_SECRET_ROUTE?.trim() ||
    process.env.NEXT_PUBLIC_ADMIN_SECRET_ROUTE?.trim() ||
    DEFAULT_ADMIN_PORTAL_SLUG;

  return raw.replace(/^\/+|\/+$/g, "") || DEFAULT_ADMIN_PORTAL_SLUG;
}

export function isMatchingAdminPortalSlug(candidate: string): boolean {
  return candidate.trim().toLowerCase() === getAdminPortalSlug().toLowerCase();
}
