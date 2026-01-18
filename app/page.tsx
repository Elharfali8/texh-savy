import Header from '@/components/Header'
import Hero from '@/components/Hero'

const Home = () => {
  return (
    <main>
      <Header />
      <div className='min-h-[calc(100vh-77px)]  w-full grid place-items-center h-full '>
        <Hero />
      </div>
    </main>
  )
}

export default Home