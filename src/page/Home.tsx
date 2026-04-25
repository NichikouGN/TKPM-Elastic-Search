import axios from "axios";
import { useCallback, useEffect, useRef, useState } from "react";
import { IoSend } from "react-icons/io5";
import { useNavigate } from "react-router";

interface TYPEAHEAD {
  id: string;
  title: string;
  author: string;
  content: string;
}

const Home = () => {
  const [search, setSearch] = useState<string>("");
  const [showTypeAhead, setShowTypeAhead] = useState<boolean>(false);
  const [typeAhead, setTypeAhead] = useState<TYPEAHEAD[]>([]);
  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navigate = useNavigate();

  const handleSearch = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  }, []);

  // Autocomplete: clicking a suggestion fills the search bar and hides the dropdown
  const handleSuggestionClick = (title: string) => {
    setSearch(title);
    setShowTypeAhead(false);
  };

  // Search button: navigate to results page with the current query
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim() === "") return;
    setShowTypeAhead(false);
    navigate(`/results?query=${encodeURIComponent(search.trim())}`);
  };

  // Debounced fetch — wait 300ms after user stops typing
  useEffect(() => {
    if (search.trim() === "") {
      setTypeAhead([]);
      setShowTypeAhead(false);
      return;
    }

    if (debounceTimer.current) clearTimeout(debounceTimer.current);

    debounceTimer.current = setTimeout(async () => {
      try {
        const res = await axios.post(
          `http://localhost:4000/search?query=${encodeURIComponent(search)}`
        );
        setTypeAhead(res.data.typeAhead ?? []);
        setShowTypeAhead(true);
      } catch (err: unknown) {
        if (err instanceof Error) console.log(err.message);
      }
    }, 300);

    return () => {
      if (debounceTimer.current) clearTimeout(debounceTimer.current);
    };
  }, [search]);

  return (
    <div className="fixed flex flex-col items-center w-screen h-screen p-4 bg-zinc-900">
      <div className="text-4xl mb-8 text-zinc-100 font-bold mt-48">
        What do you wanna read?
      </div>
      <form className="w-2/5" onSubmit={handleSubmit}>
        <div className="flex gap-4 px-4 py-2 bg-zinc-800 rounded-4xl">
          <input
            type="text"
            value={search}
            className="flex flex-1 text-zinc-100 outline-none border-none bg-transparent"
            placeholder="Enter the name of the book"
            onChange={handleSearch}
          />
          <button
            type="submit"
            className="p-2 bg-zinc-700 rounded-[50%] text-zinc-100 hover:bg-zinc-600 transition"
          >
            <IoSend />
          </button>
        </div>
      </form>

      {showTypeAhead && typeAhead.length > 0 && (
        <div className="bg-zinc-800 w-2/5 flex flex-col rounded-xl mt-2 overflow-hidden shadow-lg">
          {typeAhead.map((book) => (
            <div
              key={book.id}
              className="px-4 py-2 text-zinc-400 cursor-pointer hover:text-zinc-100 hover:bg-zinc-700 transition"
              onClick={() => handleSuggestionClick(book.title)}
            >
              {book.title}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
