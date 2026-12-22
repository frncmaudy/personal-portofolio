export default function Loading() {
  return (
    <div className="min-h-screen bg-[#F8F7F2] px-4 pt-24 pb-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-10 animate-pulse">
        {/* Navbar pill skeleton */}
        <div className="mx-auto h-12 w-80 rounded-full bg-[#171717]/8" />

        {/* Hero window skeleton */}
        <div className="h-[460px] w-full rounded-3xl bg-[#171717]/6 p-8 flex flex-col items-center justify-center gap-4">
          <div className="h-4 w-40 rounded-full bg-[#171717]/10" />
          <div className="h-12 w-3/4 max-w-md rounded-2xl bg-[#171717]/10" />
          <div className="h-6 w-1/2 max-w-xs rounded-xl bg-[#171717]/8" />
          <div className="mt-4 flex gap-3">
            <div className="h-11 w-36 rounded-full bg-[#171717]/10" />
            <div className="h-11 w-36 rounded-full bg-[#171717]/8" />
          </div>
        </div>

        {/* Cards skeleton */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div className="h-48 rounded-3xl bg-[#171717]/6" />
          <div className="h-48 rounded-3xl bg-[#171717]/6" />
          <div className="h-48 rounded-3xl bg-[#171717]/6" />
        </div>
      </div>
    </div>
  );
}
