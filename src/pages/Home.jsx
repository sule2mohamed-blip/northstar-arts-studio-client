import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getArtworks } from '../services/artworkService';

const features = [
  {
    title: 'Showcase Your Work',
    description: 'Give your artwork a place to be discovered.',
  },
  {
    title: 'Reach New Audiences',
    description: 'Put your work in front of people who appreciate creativity.',
  },
  {
    title: 'Discover Artists',
    description: 'Explore artwork from emerging creators.',
  },
  {
    title: 'Build Your Presence',
    description: 'Create an artist profile and establish your creative identity.',
  },
];

const Home = () => {
  const { user } = useAuth();
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const data = await getArtworks();
        setFeatured(data.slice(0, 4));
      } catch (error) {
        console.error('Failed to load featured artwork', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeatured();
  }, []);

  return (
    <div className="min-h-screen bg-[#071A3D]">
      {/* Hero */}
      <section className="relative overflow-hidden px-6 py-24 text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-[#102A56] to-[#071A3D] opacity-80" />
        <div className="relative max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-[#F5C542] mb-6 leading-tight">
            Where Emerging Artists Find Their North Star.
          </h1>
          <p className="text-[#F5F7FA]/80 text-lg mb-10 max-w-xl mx-auto">
            NorthStar Arts Studio gives emerging artists a place to showcase their
            creativity, discover new audiences, and connect with people who
            appreciate their work.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/explore"
              className="bg-[#F5C542] text-[#071A3D] font-semibold px-6 py-3 rounded-lg hover:bg-[#FFD966] transition"
            >
              Explore Artwork
            </Link>
            <Link
              to={user ? '/submit' : '/login'}
              className="border border-[#F5C542] text-[#F5C542] font-semibold px-6 py-3 rounded-lg hover:bg-[#F5C542] hover:text-[#071A3D] transition"
            >
              Submit Your Artwork
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Artwork */}
      <section className="px-6 py-16 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-[#F5C542] mb-8 text-center">
          Featured Artwork
        </h2>

        {loading ? (
          <p className="text-[#F5F7FA]/60 text-center">Loading artwork...</p>
        ) : featured.length === 0 ? (
          <p className="text-[#F5F7FA]/60 text-center">
            No artwork yet — be the first to submit one!
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((artwork) => (
              <Link
                key={artwork._id}
                to={`/artwork/${artwork._id}`}
                className="bg-[#102A56] rounded-xl overflow-hidden border border-[#1C275C] hover:scale-105 transition-transform duration-300"
              >
                <img
                  src={artwork.image}
                  alt={artwork.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-[#F5F7FA] font-semibold truncate">
                    {artwork.title}
                  </h3>
                  <p className="text-[#FFD966] text-sm">
                    @{artwork.artist?.username}
                  </p>
                  <p className="text-[#F5F7FA]/50 text-xs mt-1">
                    {artwork.category}
                  </p>
                  <p className="text-[#F5F7FA]/70 text-sm mt-2 line-clamp-2">
                    {artwork.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Why NorthStar */}
      <section className="px-6 py-16 bg-[#102A56]">
        <h2 className="text-3xl font-bold text-[#F5C542] mb-10 text-center">
          Why NorthStar?
        </h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div key={feature.title} className="text-center">
              <h3 className="text-[#FFD966] font-semibold text-lg mb-2">
                {feature.title}
              </h3>
              <p className="text-[#F5F7FA]/70 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;