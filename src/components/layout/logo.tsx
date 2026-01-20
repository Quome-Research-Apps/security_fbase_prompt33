import { Layers3 } from "lucide-react"
import Link from "next/link"

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" prefetch={false}>
      <Layers3 className="h-6 w-6 text-primary" />
      <span className="font-headline text-xl font-bold text-gray-900 dark:text-gray-50">CollabFlow</span>
    </Link>
  )
}
