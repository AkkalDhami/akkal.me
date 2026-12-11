import { Header } from "@/components/layouts/header"
import { Navbar } from "@/components/layouts/navbar"

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* <Navbar /> */}

      <div className="relative max-w-svw overflow-hidden py-10">
        <Header />
        <Navbar />
        {children}
      </div>
      {/* <Footer />
      <BackToTop /> */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 h-[calc(--spacing(24)+env(safe-area-inset-bottom,0))] bg-linear-to-b from-transparent from-[calc(env(safe-area-inset-bottom,0%))] to-background mask-linear-[to_top,var(--background)_15%,transparent] backdrop-blur-[1px]"></div>
    </>
  )
}
