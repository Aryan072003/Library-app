import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  fetchAuthors,
  createBook,
  deleteBook,
} from "../store/slice/authorSlice";
import AddBook from "./AddBook";

function Books({ onLogout }) {
  const dispatch = useDispatch();
  const authors = useSelector((state) => state.authors.list);
  const loading = useSelector((state) => state.authors.loading);
  const error = useSelector((state) => state.authors.error);

  const handleLogout = () => {
    localStorage.removeItem("token");
    onLogout();
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    dispatch(fetchAuthors(token));
  }, [dispatch]);

  useEffect(() => {
    if (error?.status === 401) {
      localStorage.removeItem("token");
      onLogout();
    }
  }, [error, onLogout]);

  const navigate = useNavigate();

  const handleBookClick = (bookId) => {
    navigate(`/book/${bookId}`);
  };

  const [title, setTitle] = useState("");
  const [authorId, setAuthorId] = useState("");
  const [publicationDate, setPublicationDate] = useState("");
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [reviewwriter, setReviewWriter] = useState("");

  const isFormEmpty = !title.trim() || !authorId || !publicationDate;

  const handleAddBook = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    await dispatch(
      createBook({
        token,
        authorId,
        title,
        publicationDate,
        rating,
        comment,
        reviewwriter,
      }),
    ).unwrap();
    setTitle("");
    setAuthorId("");
    setPublicationDate("");
    setRating(0);
    setComment("");
    setReviewWriter("");
  };

  const handleDeleteBook = async (bookId, e) => {
    e.stopPropagation();
    const token = localStorage.getItem("token");
    await dispatch(deleteBook({ token, bookId })).unwrap();
  };

  /* ── Star renderer ── */
  const renderStars = (rating) =>
    Array.from({ length: 5 }, (_, i) => (
      <span
        key={i}
        className={i < rating ? "text-yellow-400" : "text-gray-300"}
      >
        ★
      </span>
    ));

  /* ── Loading state ── */
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-warm-bg">
        <div className="w-14 h-14 border-4 border-warm-brown border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-warm-brown font-medium text-lg">Loading library…</p>
      </div>
    );
  }

  /* ── No authors state ── */
  if (authors.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-warm-bg px-4">
        <span className="text-7xl mb-4">📭</span>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          No Authors Found
        </h2>
        <p className="text-gray-500 text-center max-w-sm">
          The library is empty right now. Add some authors and books to get
          started.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-warm-bg py-12 px-4">
      {/* ── Page Header ── */}
      <div className="max-w-6xl mx-auto mb-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-1">
            📚 Book Library
          </h1>
          <p className="text-gray-500 text-base">
            Browse authors, their books and reader reviews
          </p>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 cursor-pointer bg-white border border-gray-200 text-warm-brown font-semibold text-sm px-4 py-2 rounded-xl shadow-sm hover:bg-emerald-50 hover:border-emerald-600 transition"
        >
          🚪 Sign Out
        </button>
      </div>
      {/* ── Add Book Form ── */}
      <AddBook
        authors={authors}
        onAddBook={handleAddBook}
        loading={loading}
        isFormEmpty={isFormEmpty}
        title={title}
        setTitle={setTitle}
        authorId={authorId}
        setAuthorId={setAuthorId}
        publicationDate={publicationDate}
        setPublicationDate={setPublicationDate}
      />
      {/* ── Author Cards Grid ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {authors.map((author) => (
          <div
            key={author.id}
            className="bg-white rounded-2xl shadow-sm overflow-hidden flex flex-col transition-transform duration-300 hover:-translate-y-1 hover:shadow-md border border-gray-100"
          >
            {/* Author Header */}
            <div className="bg-gradient-to-r from-warm-brown to-warm-brown-light px-6 py-5 text-white">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-white/25 flex items-center justify-center text-xl font-bold">
                  {author.name?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className="text-lg font-bold leading-tight">
                    {author.name}
                  </h3>
                  <p className="text-amber-100 text-sm">{author.email}</p>
                </div>
              </div>
            </div>

            {/* Books Section */}
            <div className="flex-1 px-5 py-4 space-y-4 bg-white">
              <div className="flex items-center gap-2">
                <h4 className="text-xs font-semibold uppercase tracking-widest text-warm-brown">
                  Books
                </h4>
                {author.books?.length > 0 && (
                  <span className="text-xs bg-amber-100 text-warm-brown font-semibold px-2 py-0.5 rounded-full">
                    {author.books.length}
                  </span>
                )}
              </div>

              {/* ── No Books condition ── */}
              {!author.books || author.books.length === 0 ? (
                <div className="flex flex-col items-center py-6 text-center text-gray-400">
                  <span className="text-4xl mb-2">📖</span>
                  <p className="text-sm font-medium">No books published yet</p>
                </div>
              ) : (
                author.books.map((book) => (
                  <div
                    key={book.id}
                    className="border border-gray-100 rounded-xl p-4 hover:bg-emerald-50 bg-warm-surface transition-colors duration-200 cursor-pointer"
                    onClick={() => handleBookClick(book.id)}
                  >
                    {/* Book title & date */}
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h5 className="font-bold text-gray-900 leading-snug">
                        {book.title}
                      </h5>
                      <span className="text-xs text-white bg-warm-brown rounded-full px-2 py-0.5 whitespace-nowrap shrink-0">
                        {book.publication_date}
                      </span>
                    </div>

                    {/* Click hint */}
                    <p className="text-xs text-emerald-600 mb-3">
                      Tap to view details →
                    </p>

                    {/* Reviews */}
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                          Reviews
                        </p>
                        {book.reviews?.length > 0 && (
                          <span className="text-xs bg-emerald-100 text-emerald-700 font-semibold px-1.5 py-0.5 rounded-full">
                            {book.reviews.length}
                          </span>
                        )}
                      </div>

                      {/* ── No Reviews condition ── */}
                      {!book.reviews || book.reviews.length === 0 ? (
                        <div className="flex items-center gap-2 text-gray-400 bg-white border border-dashed border-gray-200 rounded-lg px-3 py-2">
                          <span className="text-lg">💬</span>
                          <p className="text-xs">
                            No reviews yet — be the first!
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          {book.reviews.map((review) => (
                            <div
                              key={review.id}
                              className="bg-white border border-gray-100 rounded-lg px-3 py-2 shadow-sm"
                            >
                              <div className="flex items-center justify-between mb-1">
                                <div className="flex items-center gap-2">
                                  <div className="w-6 h-6 rounded-full bg-warm-brown text-white flex items-center justify-center text-xs font-bold shrink-0">
                                    {review.reviewer_name
                                      ?.charAt(0)
                                      .toUpperCase()}
                                  </div>
                                  <span className="text-sm font-semibold text-gray-800">
                                    {review.reviewer_name}
                                  </span>
                                </div>
                                <span className="flex text-sm">
                                  {renderStars(review.rating)}
                                </span>
                              </div>
                              <p className="text-xs text-gray-500 leading-relaxed pl-8">
                                {review.comment}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Delete Button */}
                    <button
                      onClick={(e) => handleDeleteBook(book.id, e)}
                      className="mt-4 px-3 py-1.5 text-red-500 border border-red-200 rounded-lg bg-white hover:bg-red-500 hover:text-white transition cursor-pointer text-xs font-semibold flex items-center gap-1"
                    >
                      🗑 Delete Book
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Card Footer */}
            <div className="px-5 py-3 bg-warm-surface border-t border-gray-100 text-xs text-gray-400 text-right">
              {author.books?.length ?? 0} book
              {author.books?.length !== 1 ? "s" : ""}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Books;
