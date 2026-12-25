export const getResearchContent = (research) => {

  if (!research) return "";

  if (typeof research === "string") {
    return research;
  }

  if (Array.isArray(research)) {

    return research
      .map((item) =>
        typeof item === "string"
          ? item
          : item?.text || ""
      )
      .filter(Boolean)
      .join("\n\n");

  }

  if (typeof research === "object") {

    return (
      research.summary ||
      research.content ||
      research.text ||
      research.research ||
      ""
    );

  }

  return "";

};


export const extractResearchSources = (research) => {

  const content = getResearchContent(research);

  const matches =
    typeof content === "string"
      ? content.match(/https?:\/\/[^\s<>"\]]+/gi) || []
      : [];

  const explicitSources = Array.isArray(research?.sources)
    ? research.sources.map((source) =>
        typeof source === "string"
          ? source
          : source?.url || source?.link
      )
    : [];

  const urls = [
    ...matches,
    ...explicitSources,
  ];

  const sources = new Map();

  for (const rawUrl of urls) {

    if (typeof rawUrl !== "string") continue;

    try {

      const cleanedUrl = rawUrl.replace(/[),.;]+$/, "");

      const url = new URL(cleanedUrl);

      if (!["http:", "https:"].includes(url.protocol)) {
        continue;
      }

      sources.set(url.href, {

        url: url.href,

        domain: url.hostname.replace(/^www\./, ""),

      });

    } catch {
      // Ignore invalid URLs
    }

  }

  return Array.from(sources.values());

};