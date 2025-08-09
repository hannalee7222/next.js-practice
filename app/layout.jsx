import Link from 'next/link';

export default function Layout({ children }) {
  return (
    <html lang="ko">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Document</title>
      </head>
      <body>
        <Link href="/products">Products로 이동</Link>
        <div>
          {children}
          여기는 layout
        </div>
      </body>
    </html>
  );
}
