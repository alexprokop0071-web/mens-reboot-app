import Link from 'next/link';

export default function Home() {
  return (
    <main className="p-8">
      <h1 className="text-4xl font-bold mb-4">Мужская Перезагрузка: 60 дней</h1>
      <p className="mb-4">Выбери раздел для начала:</p>
      <ul className="space-y-2">
        <li><Link className="underline text-blue-400" href="/discipline">Физическая дисциплина</Link></li>
        <li><Link className="underline text-blue-400" href="/mindset">Психическая твёрдость</Link></li>
        <li><Link className="underline text-blue-400" href="/identity">Мужская идентичность</Link></li>
        <li><Link className="underline text-blue-400" href="/daily">Ежедневный план</Link></li>
      </ul>
    </main>
  );
}