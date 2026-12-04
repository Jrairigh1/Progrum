export type Route =
  | { name: "reps" }
  | { name: "rep"; repId: string }
  | { name: "client"; clientId: string }
  | { name: "funded" }
  | { name: "la-abuse-calculator" }
  | { name: "funding-timelines" };

export function parseHash(hash: string): Route {
  const parts = hash.replace(/^#/, "").split("/").filter(Boolean);
  if (parts[0] === "funded") return { name: "funded" };
  if (parts[0] === "la-abuse-calculator") return { name: "la-abuse-calculator" };
  if (parts[0] === "funding-timelines") return { name: "funding-timelines" };
  if (parts[0] === "rep" && parts[1]) return { name: "rep", repId: decodeURIComponent(parts[1]) };
  if (parts[0] === "client" && parts[1]) return { name: "client", clientId: decodeURIComponent(parts[1]) };
  return { name: "reps" };
}

export function repHref(repId: string): string {
  return `#/rep/${encodeURIComponent(repId)}`;
}

export function clientHref(clientId: string): string {
  return `#/client/${encodeURIComponent(clientId)}`;
}

export function fundedHref(): string {
  return "#/funded";
}

export function laAbuseCalculatorHref(): string {
  return "#/la-abuse-calculator";
}

export function fundingTimelinesHref(): string {
  return "#/funding-timelines";
}
