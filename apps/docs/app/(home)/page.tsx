import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="flex flex-col justify-center text-center flex-1">
      <h1 className="text-2xl font-bold mb-4">AI Agent 工程师课程</h1>
      <p>
        前往{' '}
        <Link href="/docs" className="font-medium underline">
          /docs
        </Link>{' '}
        查看基础版、进阶版、引流版与超级普通版四条课程线。
      </p>
    </div>
  );
}
