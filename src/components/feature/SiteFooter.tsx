import { Link } from "react-router-dom";

const TOOLS = [
  { label: "税金＆青色申告 節税シミュレーター", href: "/tax/" },
  { label: "ふるさと納税 上限額シミュレーター", href: "/furusato/" },
  { label: "医療費控除シミュレーター", href: "/medical/" },
  { label: "転職後の手取り リアル比較", href: "/salary/" },
  { label: "年収の壁 手取り＆働き損チェッカー", href: "/wall/" },
  { label: "iDeCo・新NISA 節税＆資産シミュレーター", href: "/ideco-nisa/" },
  { label: "失業保険 もらえる総額 計算機", href: "/unemployment/" },
  { label: "バックオフィスDX 試算ツール", href: "/dx/" },
];

export default function SiteFooter() {
  return (
    <footer className="w-full border-t border-background-300/80 bg-background-200/70">
      <div className="mx-auto w-full max-w-content px-4 py-10 md:px-6 md:py-14 lg:px-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <Link to="/" className="flex cursor-pointer items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-foreground-900 text-background-50">
                <img src={`${import.meta.env.BASE_URL}logo.svg`} alt="" width="30" height="30" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-heading text-[17px] font-black tracking-tight text-foreground-950">
                  計算JAWS
                </span>
                <span className="mt-1 text-[9px] font-bold uppercase tracking-[0.18em] text-foreground-500">
                  keisan jaws
                </span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-[11.5px] leading-[1.9] text-foreground-600">
              めんどくさいお金と業務の計算を、30秒でスッキリ。税金・手取り・年収の壁・資産形成・法人DXの「知りたい数字」を、登録なし・完全無料で試せるツール集です。
            </p>

            <div id="operator" className="mt-6 scroll-mt-24 rounded-lg border border-background-300/80 bg-background-50 p-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-foreground-500">
                運営者情報
              </p>
              <dl className="mt-2.5 space-y-1.5 text-[11px] leading-relaxed text-foreground-600">
                <div className="flex gap-2">
                  <dt className="w-[76px] shrink-0 whitespace-nowrap text-foreground-500">運営</dt>
                  <dd className="min-w-0 font-bold text-foreground-900">計算JAWS運営事務局</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="w-[76px] shrink-0 whitespace-nowrap text-foreground-500">事業内容</dt>
                  <dd className="min-w-0">無料Webシミュレーターの企画・開発・運営</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="w-[76px] shrink-0 whitespace-nowrap text-foreground-500">お問い合わせ</dt>
                  <dd className="min-w-0">
                    <Link
                      to="/#contact"
                      className="cursor-pointer font-bold text-primary-600 underline decoration-primary-300 underline-offset-2 hover:text-primary-700"
                    >
                      お問い合わせフォーム
                    </Link>
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="md:col-span-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-foreground-500">
              無料ツール
            </p>
            <ul className="mt-3.5 space-y-2.5">
              {TOOLS.map((tool) => (
                <li key={tool.href}>
                  <Link
                    to={tool.href}
                    className="flex items-start gap-2 text-[12px] leading-relaxed text-foreground-700 transition-colors hover:text-foreground-950 cursor-pointer"
                  >
                    <i className="ri-arrow-right-s-line mt-[1px] text-sm text-secondary-500"></i>
                    {tool.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div id="privacy" className="mt-6 scroll-mt-24">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-foreground-500">
                プライバシーポリシー（要旨）
              </p>
              <p className="mt-2 text-[11px] leading-[1.9] text-foreground-600">
                当サイトの計算ツールは、入力値をブラウザ内のみで処理し、サーバーへの送信・保存は行いません。お問い合わせフォームでご入力いただいた内容は、返信およびサービス改善の目的にのみ利用し、第三者へ販売・提供することはありません。
              </p>
              <p className="mt-2 text-[11px] leading-[1.9] text-foreground-600">
                当サイトでは、利用状況の把握のためにGoogleアナリティクスを使用しています。Cookieなどを通じて、閲覧したページや利用環境などの情報がGoogleに送信されます。また、お問い合わせフォームの送信には外部サービス「FormSubmit」を利用しており、ご入力内容は同サービスを経由して運営者に届きます。
              </p>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-foreground-500">
              サイト情報
            </p>
            <ul className="mt-3.5 space-y-2.5">
              <li>
                <a
                  href="#operator"
                  className="cursor-pointer text-[12px] text-foreground-700 transition-colors hover:text-foreground-950"
                >
                  運営者情報
                </a>
              </li>
              <li>
                <a
                  href="#privacy"
                  className="cursor-pointer text-[12px] text-foreground-700 transition-colors hover:text-foreground-950"
                >
                  プライバシーポリシー
                </a>
              </li>
              <li>
                <a
                  href="#disclaimer"
                  className="cursor-pointer text-[12px] text-foreground-700 transition-colors hover:text-foreground-950"
                >
                  免責事項
                </a>
              </li>
              <li>
                <Link
                  to="/#contact"
                  className="cursor-pointer text-[12px] text-foreground-700 transition-colors hover:text-foreground-950"
                >
                  お問い合わせ
                </Link>
              </li>
            </ul>

            <div className="mt-6 flex items-center gap-2">
              {[
                { icon: "ri-twitter-x-line", label: "X" },
                { icon: "ri-line-line", label: "LINE" },
                { icon: "ri-mail-line", label: "メール" },
              ].map((item) => (
                <Link
                  key={item.label}
                  to="/#contact"
                  aria-label={item.label}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-foreground-200 bg-background-50 text-foreground-700 transition-colors hover:bg-foreground-900 hover:text-background-50"
                >
                  <i className={`${item.icon} text-base`}></i>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div
          id="disclaimer"
          className="mt-9 scroll-mt-24 rounded-lg border border-background-300/80 bg-background-50 p-4"
        >
          <p className="flex items-center gap-1.5 text-[11px] font-bold text-foreground-800">
            <i className="ri-error-warning-line text-sm text-primary-600"></i>
            免責事項
          </p>
          <p className="mt-1.5 text-[10.5px] leading-[1.9] text-foreground-600">
            当サイトの計算結果は、公開されている制度・税率をもとにした概算であり、税務・労務・法務上の助言ではありません。所得控除、社会保険料、自治体の税率、各社の料金改定などにより実際の金額は異なります。制度の適用可否や申告の判断は、税理士・社会保険労務士または最寄りの税務署・年金事務所にご確認ください。
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-background-300/80 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[10.5px] text-foreground-500">
              © {new Date().getFullYear()} 計算JAWS 運営事務局. All rights reserved.
            </p>
            <p className="mt-1.5 flex items-start gap-1.5 text-[10px] leading-relaxed text-foreground-600">
              <i className="ri-shield-check-line mt-[1px] shrink-0 text-[11px] text-accent-600"></i>
              最新の法改正に合わせて随時アップデートしています
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-[10.5px] text-foreground-500">
            <a href="#privacy" className="cursor-pointer whitespace-nowrap transition-colors hover:text-foreground-900">
              プライバシーポリシー
            </a>
            <a href="#disclaimer" className="cursor-pointer whitespace-nowrap transition-colors hover:text-foreground-900">
              免責事項
            </a>
            <Link to="/#contact" className="cursor-pointer whitespace-nowrap transition-colors hover:text-foreground-900">
              お問い合わせ
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}