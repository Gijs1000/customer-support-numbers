import { useState } from "react";

type Props = {
    onResults: (results: any[]) => void;
};

function SearchBar ({ onResults }: Props) {
    const [query, setQuery] = useState("");

    const handleSearch = async () => {
        const res = await fetch(`http://localhost:5000/search?query=${query}`)
        const data = await res.json();
        onResults(data.companies || []);
    };

    return (
        <div className="flex gap-2 mb-4">
            <input
                className="border rounded p-2 flex-grow"
                type="text"
                placeholder="Search for a company..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
            <button onClick={handleSearch} className="bg-blue-500 text-white px-4 py-2 rounded">
                Search
            </button>
        </div>
    );
}

export default SearchBar;