import Image from "next/image";
import Link from "next/link";
import { routes } from "@/lib/routes";

/**
 * デスクトップメニュー: ロゴ (画面左上)
 */
export function DesktopMenuLogo() {
  return (
    <Link
      href={routes.home()}
      className="fixed top-6 left-6 z-50 flex flex-col items-start gap-1 hover:opacity-90 transition-opacity"
    >
      {/* ロゴ */}
      <Image
        src="/img/tenjo-logo-black.png"
        alt="TENJO KANAZAWA"
        width={136}
        height={60}
        className="h-[60px] w-auto"
        priority
      />

      {/* テキスト */}
      <h1
        className="font-bold text-black"
        style={{
          fontSize: "14px",
          lineHeight: "1.5em",
          letterSpacing: "0.3em",
        }}
      >
        RESEARCH HUB
      </h1>
    </Link>
  );
}
