import { Link } from "react-router-dom";
import SiteHeader from "@/components/feature/SiteHeader";
import SiteFooter from "@/components/feature/SiteFooter";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background-50 font-sans text-foreground-950">
      <SiteHeader />
      <main className="mx-auto w-full max-w-content px-4 py-24 md:px-6 lg:px-10">
        <h1 className="font-heading text-2xl font-black">ページが見つかりません</h1>
        <p className="mt-3 text-sm text-foreground-600">
          アドレスが変わったか、入力に誤りがある可能性があります。
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-md bg-primary-500 px-5 py-3 text-sm font-bold text-background-50 hover:bg-primary-600"
        >
          トップページから探す
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}
