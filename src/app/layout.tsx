import type { Metadata } from 'next';
import '../styles/globals.css';
import '../styles/print.css';

export const metadata: Metadata = {
  title: 'GitHub Update Overview',
  description: 'GitHubの更新情報を日本語話者向けにわかりやすく表示・共有するアプリ',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body>
        <a href="#main-content" className="skip-to-content">
          メインコンテンツへスキップ
        </a>
        {children}
      </body>
    </html>
  );
}
