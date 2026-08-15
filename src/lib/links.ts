export function getExternalLinkProps(href: string) {
  if (!href.startsWith("http://") && !href.startsWith("https://")) {
    return {};
  }

  return {
    rel: "noopener noreferrer",
    target: "_blank",
  };
}
