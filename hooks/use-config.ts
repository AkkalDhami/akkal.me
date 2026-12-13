import { PackageManager } from "@/components/docs/icons"
import { create } from "zustand"
import { persist } from "zustand/middleware"

interface PackageManagerState {
  packageManager: PackageManager
  setPackageManager: (packageManager: PackageManager) => void
}

export const useConfig = create<PackageManagerState>()(
  persist(
    (set) => ({
      packageManager: "npm",
      setPackageManager: (packageManager: PackageManager) => {
        set({ packageManager })
      },
    }),
    {
      name: "akkal.me-package-manager-preference",
    }
  )
)
