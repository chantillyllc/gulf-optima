import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Home, ArrowLeft } from "lucide-react"

const NotFoundContent = () => {
  return (
    <section 
      className="flex-1 bg-linear-to-br from-blue-gray via-[#1a2938] to-dark-blue-gray flex items-center justify-center px-4 py-32 md:py-44"
    >
      <div className="max-w-2xl w-full text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-bold bg-linear-to-r from-gold-10 to-gold-30 bg-clip-text text-transparent mb-4">
            404
          </h1>
          <div className="h-1 w-32 bg-linear-to-r from-gold-10 to-gold-20 mx-auto mb-6" />
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Page Not Found</h2>
          <p className="text-lg text-white/70 mb-8 max-w-md mx-auto">
            The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you back on track.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            asChild
            size="lg"
            className="bg-linear-to-r from-gold-10 to-gold-20 hover:from-gold-30 hover:to-gold-10 text-white font-semibold"
          >
            <Link href="/">
              <Home className="mr-2 h-5 w-5" />
              Go Home
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-gold-10 text-gold-10 hover:bg-gold-10/10 bg-transparent hidden"
          >
            <Link href="javascript:history.back()">
              <ArrowLeft className="mr-2 h-5 w-5" />
              Go Back
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

export default NotFoundContent
