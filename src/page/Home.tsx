import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import { IoSend } from "react-icons/io5";

interface TYPEAHEAD {
  id: string;
  title: string;
}

const Home = () => {
  const [search, setSearch] = useState<string>("");
  const [showTypeAhead, setShowTypeAhead] = useState<boolean>(false);
  const [typeAhead, setTypeAhead] = useState<TYPEAHEAD[]>([]);

  const handleSearch = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  }, []);

  useEffect(() => {
    const postTypeAhead = async () => {
      try {
        const res = await axios.post(`http://localhost:4000/search?query=${search}`);
        setTypeAhead(res.data.typeAhead ?? []);
      } catch (err: unknown) {
        if (err instanceof Error) {
          console.log(err.message);
        }
      }
    };

    postTypeAhead();
  }, [search]);

  useEffect(() => {
    if (search.trim() !== "") {
      setShowTypeAhead(true);
    } else {
      setShowTypeAhead(false);
    }
  }, [search]);

  return (
    <div className="fixed flex flex-col items-center w-screen h-screen p-4 bg-zinc-900">
      <div className="text-4xl mb-8 text-zinc-100 font-bold mt-48">What do you wanna read?</div>
      <form className="w-2/5">
        <div className="flex gap-4 px-4 py-2 bg-zinc-800 rounded-4xl">
          <input
            type="text"
            className="flex flex-1 text-zinc-100 outline-none border-none"
            placeholder="Enter the name of the book"
            onChange={handleSearch}
          />
          <button className="p-2 bg-zinc-700 rounded-[50%] text-zinc-100">
            <IoSend />
          </button>
        </div>
      </form>
      {showTypeAhead && (
        <div className="bg-zinc-800 w-2/5 flex flex-col rounded-xl mt-4">
          {typeAhead.map((book) => {
            return (
              <div className="px-4 py-2 text-zinc-400 cursor-pointer hover:text-zinc-100 transition">
                {book.title}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
export default Home;
