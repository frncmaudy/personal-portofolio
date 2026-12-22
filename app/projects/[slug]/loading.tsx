export default function ProjectLoading() {
  return (
    <main className="min-h-screen bg-[#F8F7F2] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl space-y-8 animate-pulse">
        <div className="h-10 w-48 rounded-full bg-[#171717]/8" />
        <div className="space-y-4">
          <div className="h-4 w-32 rounded bg-[#171717]/8" />
          <div className="h-12 w-3/4 rounded-2xl bg-[#171717]/10" />
          <div className="h-5 w-2/3 rounded bg-[#171717]/8" />
        </div>
        <div className="aspect-[16/9] w-full rounded-3xl bg-[#171717]/8" />
        <div className="space-y-4">
          <div className="h-24 rounded-2xl bg-[#171717]/6" />
          <div className="h-24 rounded-2xl bg-[#171717]/6" />
        </div>
      </div>
    </main>
  );
}
