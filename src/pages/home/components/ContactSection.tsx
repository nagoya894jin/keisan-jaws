import { useState, type FormEvent } from "react";
import Reveal from "@/components/base/Reveal";
import { config } from "../../../../config.js";

// 届け先が未設定の間は、Readdyの受付（Readdyの管理画面に届く）を使う
const READDY_ADDR = "https://readdy.ai/api/form/dck81241tadad3o3o20g";
const FAILED = "送信に失敗しました。時間をおいてもう一度お試しください。";

/** FormSubmit経由でメールとして届ける */
async function sendByMail(formData: FormData): Promise<boolean> {
  const field = (name: string) => String(formData.get(name) ?? "").trim();
  const response = await fetch(`https://formsubmit.co/ajax/${config.contactFormId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      _subject: `【計算JAWS】お問い合わせ：${field("category")}`,
      _template: "table",
      お名前: field("name") || "（未記入）",
      ...(field("email") ? { email: field("email") } : {}),
      種類: field("category"),
      内容: field("message") || "（未記入）",
    }),
  });
  const result = (await response.json().catch(() => null)) as { success?: string | boolean } | null;
  return response.ok && String(result?.success) === "true";
}
const MAX_MESSAGE = 500;

const CATEGORIES = [
  "計算結果について",
  "ツールの不具合",
  "掲載・取材のご相談",
  "その他",
];

type Status = "idle" | "sending" | "success" | "error";

export default function ContactSection() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const honeypot = String(formData.get("website_alt") ?? "").trim();
    formData.delete("website_alt");

    if (honeypot) {
      setStatus("success");
      form.reset();
      setMessage("");
      return;
    }

    const text = String(formData.get("message") ?? "");
    if (text.length > MAX_MESSAGE) {
      setStatus("error");
      setErrorMessage(`お問い合わせ内容は${MAX_MESSAGE}文字以内でご入力ください。`);
      return;
    }

    setStatus("sending");
    setErrorMessage("");

    try {
      if (config.contactFormId) {
        if (await sendByMail(formData)) {
          setStatus("success");
          form.reset();
          setMessage("");
        } else {
          setStatus("error");
          setErrorMessage(FAILED);
        }
        return;
      }

      const response = await fetch(READDY_ADDR, {
        method: "POST",
        body: formData,
      });
      const responseText = await response.text();
      let parsed: {
        code?: string;
        message?: string;
        meta?: { message?: string; detail?: string };
      } | null = null;

      try {
        parsed = JSON.parse(responseText) as typeof parsed;
      } catch {
        parsed = null;
      }

      const serverMessage =
        parsed?.meta?.message || parsed?.message || parsed?.meta?.detail || responseText;
      const isSpam = typeof serverMessage === "string" && serverMessage.toLowerCase().includes("spam");
      const ok = response.ok && parsed?.code === "OK" && !isSpam;

      if (!ok) {
        setStatus("error");
        setErrorMessage(
          serverMessage && serverMessage.length < 160
            ? serverMessage
            : FAILED,
        );
        return;
      }

      setStatus("success");
      form.reset();
      setMessage("");
    } catch {
      setStatus("error");
      setErrorMessage("通信エラーが発生しました。ネットワーク環境を確認して、もう一度お試しください。");
    }
  };

  return (
    <section id="contact" className="w-full scroll-mt-20 bg-background-50 py-14 md:py-20">
      <div className="mx-auto w-full max-w-content px-4 md:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary-600">
                Contact
              </p>
              <h2 className="mt-2 font-heading text-2xl font-black leading-snug tracking-tight text-foreground-950 md:text-[30px]">
                お問い合わせ
              </h2>
              <p className="mt-3 text-[12.5px] leading-[1.9] text-foreground-600">
                「この条件ではどう計算される？」「うちの会社の場合は？」など、ツールについてのご質問を受け付けています。
                計算結果の解釈や個別の税務判断はお答えできませんが、ツールの改善に役立てさせていただきます。
              </p>

              <ul className="mt-5 space-y-2.5">
                {[
                  { icon: "ri-time-line", text: "通常2〜3営業日以内にご返信します" },
                  { icon: "ri-shield-keyhole-line", text: "ご入力内容は返信目的にのみ利用します" },
                  { icon: "ri-customer-service-2-line", text: "個人・法人どちらのご相談も受け付けます" },
                ].map((item) => (
                  <li key={item.text} className="flex items-start gap-2 text-[11.5px] text-foreground-700">
                    <i className={`${item.icon} mt-[1px] text-sm text-accent-600`}></i>
                    {item.text}
                  </li>
                ))}
              </ul>

              <div className="mt-5 rounded-lg border border-background-300/70 bg-background-100 p-3.5">
                <p className="flex items-center gap-1.5 text-[11px] font-bold text-foreground-900">
                  <i className="ri-information-line text-sm text-primary-600"></i>
                  運営者
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-foreground-600">
                  計算JAWS運営事務局（無料Webシミュレーターの企画・開発・運営）
                </p>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <form
              id="keisanjaws-contact-form"
              data-readdy-form
              onSubmit={handleSubmit}
              className="box-border w-full rounded-lg border border-background-300/80 bg-background-100 p-4 md:p-6"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-heading text-sm font-black text-foreground-950 md:text-base">
                  フォームからのご連絡
                </h3>
                <span className="text-[10px] font-bold text-foreground-500">すべて任意項目</span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="min-w-0">
                  <label
                    htmlFor="contact-name"
                    className="mb-1 block text-[11px] font-bold text-foreground-700"
                  >
                    お名前
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="例）山田 太郎"
                    className="box-border w-full rounded-md border border-background-300 bg-background-50 px-3 py-2.5 text-sm text-foreground-900 outline-none transition-colors placeholder:text-foreground-400 focus:border-primary-400 focus:ring-2 focus:ring-primary-200"
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="contact-email"
                    className="mb-1 block text-[11px] font-bold text-foreground-700"
                  >
                    メールアドレス
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="例）you@example.com"
                    className="box-border w-full rounded-md border border-background-300 bg-background-50 px-3 py-2.5 text-sm text-foreground-900 outline-none transition-colors placeholder:text-foreground-400 focus:border-primary-400 focus:ring-2 focus:ring-primary-200"
                  />
                </div>
              </div>

              <div className="mt-3 min-w-0">
                <label
                  htmlFor="contact-category"
                  className="mb-1 block text-[11px] font-bold text-foreground-700"
                >
                  お問い合わせの種類
                </label>
                <select
                  id="contact-category"
                  name="category"
                  defaultValue={CATEGORIES[0]}
                  className="box-border w-full cursor-pointer rounded-md border border-background-300 bg-background-50 px-3 py-2.5 text-sm text-foreground-900 outline-none transition-colors focus:border-primary-400 focus:ring-2 focus:ring-primary-200"
                >
                  {CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-3 min-w-0">
                <div className="mb-1 flex items-center justify-between gap-2">
                  <label
                    htmlFor="contact-message"
                    className="text-[11px] font-bold text-foreground-700"
                  >
                    お問い合わせ内容
                  </label>
                  <span
                    className={`num text-[10px] ${
                      message.length > MAX_MESSAGE ? "font-bold text-primary-600" : "text-foreground-500"
                    }`}
                  >
                    {message.length} / {MAX_MESSAGE}
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  maxLength={MAX_MESSAGE}
                  value={message}
                  onChange={(e) => setMessage(e.target.value.slice(0, MAX_MESSAGE))}
                  placeholder="例）副業の売上が年間120万円の場合、青色申告にするとどのくらい変わりますか？"
                  className="box-border w-full resize-none rounded-md border border-background-300 bg-background-50 px-3 py-2.5 text-sm leading-relaxed text-foreground-900 outline-none transition-colors placeholder:text-foreground-400 focus:border-primary-400 focus:ring-2 focus:ring-primary-200"
                />
              </div>

              <input
                type="text"
                name="website_alt"
                className="field-ghost"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                readOnly
              />

              {status === "success" && (
                <p className="mt-3 flex items-start gap-2 rounded-md border border-accent-200 bg-accent-50 px-3 py-2.5 text-[11.5px] font-bold leading-relaxed text-accent-800">
                  <i className="ri-checkbox-circle-line mt-[1px] text-base"></i>
                  お問い合わせを送信しました。内容を確認のうえ、担当よりご連絡いたします。
                </p>
              )}

              {status === "error" && (
                <p className="mt-3 flex items-start gap-2 rounded-md border border-primary-200 bg-primary-50 px-3 py-2.5 text-[11.5px] font-bold leading-relaxed text-primary-700">
                  <i className="ri-error-warning-line mt-[1px] text-base"></i>
                  {errorMessage}
                </p>
              )}

              <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[10px] leading-relaxed text-foreground-500">
                  送信いただいた時点で、
                  <a href="#privacy" className="cursor-pointer underline underline-offset-2">
                    プライバシーポリシー
                  </a>
                  に同意したものとみなします。
                </p>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md bg-primary-500 px-5 py-3 text-[12.5px] font-bold text-background-50 transition-colors hover:bg-primary-600 disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap"
                >
                  {status === "sending" ? (
                    <>
                      <i className="ri-loader-4-line animate-spin text-sm"></i>
                      送信中…
                    </>
                  ) : (
                    <>
                      この内容で送信する
                      <i className="ri-send-plane-line text-sm"></i>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}