import { useState } from 'react';
import SearchBar from './components/SearchBar';
import ResultsList from './components/ResultsList';
import SubmitForm from './components/SubmitForm';

function App() {
    const [results, setResults] = useState([]);

    return (
        <div className="p-6 max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold mb-4">Talk to a Human 📞</h1>
            <SearchBar onResults={setResults} />
            <ResultsList results={results} />
            <hr className="my-6" />
            <SubmitForm />
        </div>
    );
}

export default App;

