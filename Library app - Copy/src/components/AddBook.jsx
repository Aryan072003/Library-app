import React from "react";

const AddBook = ({
  authors,
  onAddBook,
  loading,
  isFormEmpty,
  title,
  setTitle,
  authorId,
  setAuthorId,
  publicationDate,
  setPublicationDate,
}) => {
  const fieldClass =
    "w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-warm-brown text-sm placeholder-gray-400 transition bg-warm-surface text-gray-800";

  return (
    <div className="max-w-6xl mx-auto mb-10">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Add New Book</h2>
      <form
        className="bg-white border border-gray-100 p-6 rounded-xl shadow-sm"
        onSubmit={onAddBook}
      >
        <div className="mb-4">
          <label className="block text-xs font-semibold text-warm-brown uppercase tracking-widest mb-1">
            Book Title
          </label>
          <input
            type="text"
            name="title"
            placeholder="Enter book title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={fieldClass}
          />
        </div>
        <div className="mb-4">
          <label className="block text-xs font-semibold text-warm-brown uppercase tracking-widest mb-1">
            Author
          </label>
          <select
            name="authorId"
            value={authorId}
            onChange={(e) => setAuthorId(e.target.value)}
            className={fieldClass}
          >
            <option value="">Select an author</option>
            {authors
              .filter(
                (author) => author.name.toLowerCase() !== "select an author",
              )
              .map((author) => (
                <option key={author.id} value={author.id}>
                  {author.name}
                </option>
              ))}
          </select>
        </div>
        <div className="mb-4">
          <label className="block text-xs font-semibold text-warm-brown uppercase tracking-widest mb-1">
            Publication Date
          </label>
          <input
            type="date"
            name="publicationDate"
            value={publicationDate}
            onChange={(e) => setPublicationDate(e.target.value)}
            className={fieldClass}
          />
        </div>
        <button
          type="submit"
          disabled={isFormEmpty || loading}
          className="bg-gradient-to-r cursor-pointer px-5 py-2.5 from-warm-brown to-warm-brown-light text-white font-semibold rounded-xl hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Add Book
        </button>
      </form>
    </div>
  );
};

export default AddBook;
