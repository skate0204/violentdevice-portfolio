export const siteConfig = {
  name: "ぼうりょくそうち",
  shortName: "ぼうりょくそうち",
  tagline: "制作物と試行錯誤が蓄積されていく場所",
  title: "ぼうりょくそうち | つくる人の研究所",
  description:
    "精神科相談員として働きながら、AI活用、個人開発、ゲーム制作、Webツール制作、Bot開発に取り組む ぼうりょくそうち の日本語ポートフォリオ兼制作ログです。",
  // TODO: 独自ドメイン確定後は Pages の仮URLではなく正式URLへ差し替える
  siteUrl: "https://violentdevice.pages.dev",
  author: "ぼうりょくそうち",
  locale: "ja_JP",
  // TODO: 公開用の連絡先を変更する場合は mailto の値も合わせて更新する
  email: "skate0204@icloud.com",
  ogImage: "/images/og-default.svg",
  logoImage: "/images/logo-bouryokusochi.png",
  nav: [
    { href: "/", label: "Home" },
    { href: "/works", label: "Works" },
    { href: "/blog", label: "Blog" },
    { href: "/lab", label: "Lab" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
  socialLinks: [
    // TODO: アカウント変更時は OGP / 構造化データ / Contact 表示もこの値を参照する
    { label: "GitHub", href: "https://github.com/skate0204" },
    { label: "X", href: "https://x.com/violentdevice" },
    { label: "Email", href: "mailto:skate0204@icloud.com" },
  ],
} as const;
