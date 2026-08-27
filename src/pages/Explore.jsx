import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getArtworks } from '../services/artworkService';

const categories = [
  'All',
  'Painting',
  'Digital Art',
  'Photography',
  'Drawing',
  'Illustration',
  'Sculpture',
  'Other',
];

const Explore = () => {
  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  useEffect(() => {
    const fetchArtworks = async () => {
      try {
        const data = await getArtworks();
        setArtworks(data);
      } catch (error) {
        console.error('Failed to load artwork', error);
      } finally {
        setLoading(false);
      }
    };

    fetchArtworks();
  }, []);

  const filtered = artworks.filter((art) => {
    const matchesSearch =
      art.title.toLowerCase().includes(search.toLowerCase()) ||
      art.artist?.username?.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'All' || art.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-[#071A3D] px-6 py-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-[#F5C542] mb-8 text-center">
          Explore Artwork
        </h1>

        {/* Search + filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-10 justify-center">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title or artist..."
            className="bg-[#102A56] border border-[#1C275C] rounded-lg px-4 py-2 text-[#F5F7FA] w-full sm:w-72 focus:outline-none focus:border-[#F5C542] transition"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="bg-[#102A56] border border-[#1C275C] rounded-lg px-4 py-2 text-[#F5F7FA] focus:outline-none focus:border-[#F5C542] transition"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {loading ? (
          <p className="text-[#F5F7FA]/60 text-center">Loading artwork...</p>
        ) : filtered.length === 0 ? (
          <p className="text-[#F5F7FA]/60 text-center">No artwork found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((artwork) => (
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
      </div>
    </div>
  );
};

export default Explore;