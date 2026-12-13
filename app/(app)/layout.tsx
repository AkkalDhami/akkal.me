import { Footer } from "@/components/layouts/footer"
import { Header } from "@/components/layouts/header"
import { Navbar } from "@/components/layouts/navbar"
import { BackToTop } from "@/components/ui/back-to-top"
import { Toaster } from "@/components/ui/toast"

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="animate-fade-in-blur relative max-w-svw overflow-x-clip px-4 py-10 pb-30 sm:pb-26">
        <Header />
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </div>

      <BackToTop />
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 h-[calc(--spacing(24)+env(safe-area-inset-bottom,0))] bg-linear-to-b from-transparent from-[calc(env(safe-area-inset-bottom,0%))] to-background mask-linear-[to_top,var(--background)_15%,transparent] backdrop-blur-[1px]"></div>
      <Toaster />
    </>
  )
}
