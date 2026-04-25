import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { IoArrowBack, IoSearch } from "react-icons/io5";

interface Book {
  id: string;
  title: string;
  author: string;
  content: string;
}

const Results = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("query") ?? "";
  const [results, setResults] = useState<Book[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!query) return;

    const fetchResults = async () => {
      setLoading(true);
      try {
        const res = await axios.post(
          `http://localhost:4000/search?query=${encodeURIComponent(query)}`
        );
        setResults(res.data.typeAhead ?? []);
      } catch (err: unknown) {
        if (err instanceof Error) console.log(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [query]);

  return (
    <div className="min-h-screen bg-zinc-900 px-8 py-6">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={() => navigate("/")}
          className="p-2 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 rounded-full transition"
        >
          <IoArrowBack size={20} />
        </button>
        <div className="flex items-center gap-2 text-zinc-400">
          <IoSearch size={18} />
          <span className="text-zinc-100 font-semibold text-lg">"{query}"</span>
          {!loading && (
            <span className="text-zinc-500 text-sm">
              — {results.length} result{results.length !== 1 ? "s" : ""}
            </span>
          )}
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="flex justify-center mt-32">
          <div className="text-zinc-500 text-lg animate-pulse">Searching...</div>
        </div>
      )}

      {/* No results */}
      {!loading && results.length === 0 && (
        <div className="flex flex-col items-center mt-32 gap-3">
          <div className="text-zinc-400 text-xl">No books found</div>
          <div className="text-zinc-600 text-sm">Try a different search term</div>
        </div>
      )}

      {/* Results grid */}
      {!loading && results.length > 0 && (
        <div className="flex flex-wrap justify-center gap-4 max-w-6xl w-full">
          {results.map((book) => (
            <div
              key={book.id}
              className="bg-zinc-800 rounded-2xl p-6 flex flex-col gap-3 hover:bg-zinc-700 transition cursor-pointer w-full"
            >
              {/* Title */}
              <h2 className="text-zinc-100 font-bold text-xl leading-tight">
                {book.title}
              </h2>

              {/* Author */}
              <div className="text-zinc-400 text-sm font-medium">
                by {book.author}
              </div>

              {/* Divider */}
              <div className="border-t border-zinc-600" />

              {/* Content / description */}
              <p className="text-zinc-400 text-sm leading-relaxed">
                {book.content}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Results;
