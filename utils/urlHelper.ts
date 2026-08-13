/**
 * Validates if a URL is safe for redirection.
 * A URL is considered safe if it is a relative path (starts with '/')
 * or if it belongs to an allowed domain (pea.co.th).
 *
 * @param url The URL to validate
 * @returns The original URL if safe, otherwise a default safe URL ('/')
 */
export const getSafeRedirectUrl = (url: string | undefined | null): string => {
  if (!url) {
    return "/";
  }

  // Allow relative URLs
  if (url.startsWith("/") && !url.startsWith("//")) {
    return url;
  }

  try {
    const parsedUrl = new URL(url);
    const allowedDomains = ["pea.co.th"];
    
    // Check if the hostname ends with any of the allowed domains
    const isAllowed = allowedDomains.some(domain => 
      parsedUrl.hostname === domain || parsedUrl.hostname.endsWith("." + domain)
    );

    if (isAllowed) {
      return url;
    }
  } catch (e) {
    // If URL parsing fails, it's not a valid absolute URL
    // We already checked for relative URLs above
  }

  return "/";
};
