import Link from "next/link";

export default function Home() {
  return (
    <main className="section-wrap py-24">
      <h1 className="text-4xl font-bold">homeimprovement.bid</h1>
      <p className="mt-4 text-lg text-zinc-700">Get Connected. Get Quotes.</p>
      <Link href="/cincinnati-oh-roofing" className="mt-8 inline-block rounded bg-brandRed px-6 py-3 font-semibold text-white">
        Go to Cincinnati Roofing Page
      </Link>
    </main>
  );
}
