import fs from 'fs';

export default function Page() {
  const path = process.cwd() + '/app/page.jsx';
  const paths = process.cwd();
  const files = fs.readdirSync(paths);

  return (
    <div>
      <p>여기는 layout 파일 절대 경로: {path}</p>
      <h2>모든 폴더와 파일 이름</h2>
      <ul>
        {files.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </div>
  );
}
