"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

declare global {
  interface Window {
    goatcounter?: { count?: (vars?: { path?: string }) => void };
  }
}

/**
 * GoatCounter 방문 통계 (쿠키 없음).
 * 기본 스크립트는 첫 로드만 세므로 자동 집계를 끄고(no_onload),
 * 새로고침 없는 페이지 이동까지 경로가 바뀔 때마다 직접 집계한다.
 * localhost 방문은 GoatCounter 스크립트가 스스로 제외한다.
 */
export function Analytics({ code }: { code: string }) {
  const pathname = usePathname();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!ready) return;
    window.goatcounter?.count?.({ path: window.location.pathname + window.location.search });
  }, [ready, pathname]);

  return (
    <Script
      src="https://gc.zgo.at/count.js"
      strategy="afterInteractive"
      data-goatcounter={`https://${code}.goatcounter.com/count`}
      data-goatcounter-settings='{"no_onload": true}'
      onLoad={() => setReady(true)}
    />
  );
}
