import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchBookById, createReview } from "../store/slice/authorSlice";

const authorMapper = {
  2: "J.K. Rowling",
  3: "George R.R. Martin",
  4: "Agatha Christie",
  5: "John Doe",
};

function BookDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { selectedBook, loading, error } = useSelector(
    (state) => state.authors,
  );

  const [reviewer_name, setReviewerName] = useState("");
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const isSubmitDisabled =
    !reviewer_name?.trim() ||
    !comment?.trim() ||
    rating < 1 ||
    rating > 5 ||
    loading;

  useEffect(() => {
    const token = localStorage.getItem("token");
    dispatch(fetchBookById({ token, id }));
  }, [dispatch, id]);

  const handleAddReview = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    await dispatch(
      createReview({
        token,
        bookId: id,
        reviewer_name,
        rating,
        comment,
      }),
    ).unwrap();
    if (createReview.fulfilled.match) {
      dispatch(fetchBookById({ token, id }));
    }
    setReviewerName("");
    setRating(0);
    setComment("");
  };

  const renderStars = (rating) =>
    Array.from({ length: 5 }, (_, i) => (
      <span
        key={i}
        className={i < rating ? "text-yellow-400" : "text-gray-300"}
      >
        ★
      </span>
    ));

  /* ── Average rating helper ── */
  const avgRating = selectedBook?.reviews?.length
    ? (
        selectedBook.reviews.reduce((sum, r) => sum + r.rating, 0) /
        selectedBook.reviews.length
      ).toFixed(1)
    : null;

  /* ── Loading ── */
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-warm-bg">
        <div className="w-14 h-14 border-4 border-warm-brown border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-warm-brown font-medium text-lg">Loading book…</p>
      </div>
    );
  }

  /* ── Error ── */
  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-warm-bg gap-3">
        <span className="text-6xl">📕</span>
        <p className="text-2xl font-bold text-red-500">Failed to load book</p>
        <p className="text-gray-500 text-sm">{error.messages}</p>
      </div>
    );
  }

  if (!selectedBook) return null;

  return (
    <div className="min-h-screen bg-warm-bg py-10 px-4">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* ── Hero Card ── */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
          {/* Coloured banner */}
          <div className="bg-gradient-to-r from-warm-brown to-warm-brown-light px-8 py-8">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-amber-100 opacity-80 mb-3">
              📚 Book Detail
            </span>
            <h1 className="text-3xl font-extrabold text-white leading-tight mb-4">
              {selectedBook.title}
            </h1>
            <div className="flex flex-wrap gap-4 text-sm text-amber-100 opacity-90">
              <span className="flex items-center gap-1">
                ✍️{" "}
                <span className="font-medium">
                  {authorMapper[selectedBook.author] ?? "Unknown Author"}
                </span>
              </span>
              <span className="flex items-center gap-1">
                📅{" "}
                <span className="font-medium">
                  {selectedBook.publication_date}
                </span>
              </span>
              {avgRating && (
                <span className="flex items-center gap-1">
                  ⭐ <span className="font-medium">{avgRating} / 5</span>
                  <span className="opacity-70 ml-1">
                    ({selectedBook.reviews.length} review
                    {selectedBook.reviews.length !== 1 ? "s" : ""})
                  </span>
                </span>
              )}
            </div>
          </div>
        </div>

        {/* ── Reviews Section ── */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            💬 Reader Reviews
            {selectedBook.reviews?.length > 0 && (
              <span className="text-xs bg-emerald-100 text-emerald-700 font-semibold px-2 py-0.5 rounded-full">
                {selectedBook.reviews.length}
              </span>
            )}
          </h2>

          {!selectedBook.reviews?.length ? (
            <div className="flex flex-col items-center py-10 text-gray-400 gap-2">
              <span className="text-5xl">💬</span>
              <p className="font-medium">No reviews yet — be the first!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {selectedBook.reviews.map((review) => (
                <div
                  key={review.id}
                  className="rounded-xl border border-gray-100 bg-warm-surface p-4 hover:bg-emerald-50 transition-colors duration-200"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-warm-brown text-white flex items-center justify-center text-sm font-bold shrink-0">
                        {review.reviewer_name?.charAt(0).toUpperCase()}
                      </div>
                      <span className="font-semibold text-gray-800 text-sm">
                        {review.reviewer_name}
                      </span>
                    </div>
                    <div className="flex text-base">
                      {renderStars(review.rating)}
                    </div>
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed pl-10">
                    {review.comment}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ── Add Review Form ── */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-5 flex items-center gap-2">
            ✏️ Write a Review
          </h3>
          <form onSubmit={handleAddReview} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-warm-brown uppercase tracking-wider mb-1">
                Your Name
              </label>
              <input
                type="text"
                placeholder="e.g. Jane Doe"
                value={reviewer_name}
                onChange={(e) => setReviewerName(e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-warm-brown text-sm placeholder-gray-400 transition bg-warm-surface"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-warm-brown uppercase tracking-wider mb-2">
                Rating
              </label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className={`text-3xl transition-transform duration-100 hover:scale-110 cursor-pointer ${
                      star <= rating ? "text-yellow-400" : "text-gray-300"
                    }`}
                  >
                    ★
                  </button>
                ))}
                {rating > 0 && (
                  <span className="ml-2 self-center text-sm text-gray-400">
                    {rating} / 5
                  </span>
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-warm-brown uppercase tracking-wider mb-1">
                Your Review
              </label>
              <textarea
                placeholder="Share your thoughts about this book…"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-warm-brown text-sm placeholder-gray-400 transition resize-none bg-warm-surface"
                rows="4"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitDisabled}
              className={`w-full py-3 rounded-xl font-semibold text-sm tracking-wide transition ${
                isSubmitDisabled
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-gradient-to-r from-warm-brown to-warm-brown-light text-white hover:opacity-90 cursor-pointer shadow-md"
              }`}
            >
              {loading ? "Submitting…" : "Submit Review"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default BookDetails;
