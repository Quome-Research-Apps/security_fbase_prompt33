import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet"
import { Menu } from "lucide-react"
import { Logo } from "./logo"
import { UserNav } from "./user-nav"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-auto flex items-center">
          <Logo />
        </div>
        <nav className="hidden md:flex md:items-center md:gap-6 text-sm font-medium">
          <Link href="#features" className="text-muted-foreground transition-colors hover:text-foreground">
            Features
          </Link>
          <Link href="#" className="text-muted-foreground transition-colors hover:text-foreground">
            Pricing
          </Link>
          <Link href="#" className="text-muted-foreground transition-colors hover:text-foreground">
            About
          </Link>
        </nav>
        <div className="flex items-center gap-4 ml-auto">
          <div className="hidden md:flex items-center gap-4">
             <UserNav />
          </div>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <Logo />
              <div className="grid gap-4 py-6">
                <Link href="#features" className="flex w-full items-center py-2 text-lg font-semibold">
                  Features
                </Link>
                <Link href="#" className="flex w-full items-center py-2 text-lg font-semibold">
                  Pricing
                </Link>
                <Link href="#" className="flex w-full items-center py-2 text-lg font-semibold">
                  About
                </Link>
                 <div className="mt-4">
                    <UserNav />
                 </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
