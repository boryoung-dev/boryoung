// Vercel 환경변수 NEXT_PUBLIC_SITE_URL 이 www 없는 주소로 들어가 있어도
// 대표 주소(canonical·sitemap·robots)는 항상 www 로 맞춘다. www 없는 주소는 307 로 www 로 넘어간다.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.boryoung.co.kr")
  .replace(/^https?:\/\/boryoung\.co\.kr/, "https://www.boryoung.co.kr")
  .replace(/\/+$/, "");
export const SITE_NAME = "(주)보령항공여행사";
export const SITE_NAME_SHORT = "보령항공여행";
export const SITE_DESCRIPTION = "23년 전통의 해외골프투어 전문 여행사. 일본, 태국, 베트남, 대만 등 다양한 골프여행 상품을 만나보세요.";
export const SITE_PHONE = "1588-0320";
export const SITE_EMAIL = "admin@boryoung.com";
export const SITE_ADDRESS = "경기도 김포시 태장로 795번길 23, 537호(장기동)";
export const SITE_KAKAO = "https://pf.kakao.com/_XaITs";
