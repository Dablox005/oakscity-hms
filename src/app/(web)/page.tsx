import FeaturedRoom from '@/components/FeaturedRoom/FeaturedRoom';
import Gallery from '@/components/Gallery/Gallery';
import HeroSection from '@/components/HeroSection/HeroSection';
import NewsLetter from '@/components/NewsLetter/NewsLetter';
import PageSearch from '@/components/PageSearch/PageSearch';
import { getFeaturedRoom } from '@/libs/apis';

const Home = async () => {
  const featuredRoom = await getFeaturedRoom();
  
  // Quick debugging check in your VS Code terminal
  console.log("SANITY DATA:", featuredRoom);
  return (
    <>
      <HeroSection />
      <PageSearch />
      {featuredRoom ? (
        <FeaturedRoom featuredRoom={featuredRoom} />
      ) : (
        <div className="text-center py-10 text-red-500 bg-neutral-100 dark:bg-neutral-900 rounded-xl my-4">
          ⚠️ No Featured Room data returned from Sanity Studio. Check your document toggles or query.
        </div>
      )}
      <Gallery />
      <NewsLetter />
    </>
  );
};

export default Home;
