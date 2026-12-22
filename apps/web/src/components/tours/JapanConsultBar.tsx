const KAKAO_CHANNEL_URL = "https://pf.kakao.com/_XaITs";

export function JapanConsultBar() {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-[color:var(--border)] bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-[color:var(--fg)] leading-relaxed">
        원하는 출발일·인원이 정해지셨나요? 항공 포함 맞춤 견적을 바로 안내해 드립니다
      </p>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:shrink-0">
        <a
          href="tel:1588-0320"
          className="inline-flex h-10 items-center justify-center rounded-full border border-[color:var(--border)] px-4 text-sm font-semibold text-[color:var(--fg)] hover:bg-[color:var(--surface)] transition-colors"
        >
          대표번호 1588-0320
        </a>
        <a
          href={KAKAO_CHANNEL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center justify-center rounded-full bg-[#FAE100] px-4 text-sm font-bold text-[#371D1E] hover:bg-[#F5D800] transition-colors"
        >
          카카오톡 빠른 상담
        </a>
      </div>
    </div>
  );
}
