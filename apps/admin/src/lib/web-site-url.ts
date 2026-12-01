// 홈페이지 대표 주소는 www (www 없는 주소는 www 로 리다이렉트된다)
export const WEB_SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.boryoung.co.kr")
  .replace(/^https?:\/\/boryoung\.co\.kr/, "https://www.boryoung.co.kr")
  .replace(/\/+$/, "");

// 홈페이지 기준 상대경로(/tours, /images/...)를 관리자 도메인이 아닌 홈페이지 주소로 연다
export function resolveWebSiteUrl(path: string) {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  return `${WEB_SITE_URL}${path}`;
}
