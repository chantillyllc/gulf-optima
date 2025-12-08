import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import NotFoundContent from "@/components/not-found-content"

const NotFound = () => {
  return (
    <>
      <Navbar/>
        <main className="flex flex-col flex-1">
          <NotFoundContent />
        </main>
      <Footer/>
    </>
  )
}

export default NotFound
