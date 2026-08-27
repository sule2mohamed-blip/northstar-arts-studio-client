import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const categories = [
  'Painting',
  'Digital Art',
  'Photography',
  'Drawing',
  'Illustration',
  'Sculpture',
  'Other',
];

const SubmitArtwork = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Painting',
    image: '',
    artistNotes: '',
  });
  const [showPrank, setShowPrank] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowPrank(true);
  };

  return (
    <div className="min-h-screen bg-[#071A3D] flex items-center justify-center px-4 py-12 relative">
      <div className="w-full max-w-2xl bg-[#102A56] rounded-2xl shadow-xl p-8 border border-[#1C275C]">
        <h1 className="text-3xl font-bold text-[#F5C542] mb-2 text-center">
          Submit Your Artwork
        </h1>
        <p className="text-[#F5F7FA]/70 text-center mb-6">
          Share your creativity with the NorthStar community
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[#F5F7FA] text-sm mb-1">Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full bg-[#071A3D] border border-[#1C275C] rounded-lg px-4 py-2 text-[#F5F7FA] focus:outline-none focus:border-[#F5C542] transition"
              placeholder="Give your piece a title"
            />
          </div>

          <div>
            <label className="block text-[#F5F7FA] text-sm mb-1">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={4}
              className="w-full bg-[#071A3D] border border-[#1C275C] rounded-lg px-4 py-2 text-[#F5F7FA] focus:outline-none focus:border-[#F5C542] transition resize-none"
              placeholder="Tell people about this piece"
            />
          </div>

          <div>
            <label className="block text-[#F5F7FA] text-sm mb-1">Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full bg-[#071A3D] border border-[#1C275C] rounded-lg px-4 py-2 text-[#F5F7FA] focus:outline-none focus:border-[#F5C542] transition"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[#F5F7FA] text-sm mb-1">Upload Your Artwork</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleChange}
              className="w-full bg-[#071A3D] border border-[#1C275C] rounded-lg px-4 py-2 text-[#F5F7FA] focus:outline-none focus:border-[#F5C542] transition file:mr-4 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:bg-[#F5C542] file:text-[#071A3D] file:font-semibold"
            />
          </div>

          <div>
            <label className="block text-[#F5F7FA] text-sm mb-1">
              Artist Notes <span className="text-[#F5F7FA]/40">(optional)</span>
            </label>
            <textarea
              name="artistNotes"
              value={formData.artistNotes}
              onChange={handleChange}
              rows={3}
              className="w-full bg-[#071A3D] border border-[#1C275C] rounded-lg px-4 py-2 text-[#F5F7FA] focus:outline-none focus:border-[#F5C542] transition resize-none"
              placeholder="Any thoughts behind this piece?"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#F5C542] text-[#071A3D] font-semibold py-2.5 rounded-lg hover:bg-[#FFD966] transition"
          >
            Submit Artwork
          </button>
        </form>
      </div>

      {showPrank && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4">
          <div className="bg-gradient-to-br from-pink-500 via-purple-500 to-yellow-400 rounded-3xl p-10 text-center shadow-2xl animate-bounce max-w-sm">
            <p className="text-5xl mb-4">🤣🎉😂</p>
            <h2 className="text-3xl font-extrabold text-white drop-shadow-lg mb-2">
              You've been PRANKED by Shy!
            </h2>
            <p className="text-white/90 mb-6">Gotcha! 😆🎊</p>
            <button
              onClick={() => setShowPrank(false)}
              className="bg-white text-purple-600 font-bold px-6 py-2 rounded-full hover:scale-105 transition"
            >
                            You loser 😄
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SubmitArtwork;