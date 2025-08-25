type Props = {
    results: any[];
};

function ResultsList( { results }: Props) {
    if (!results.length) return <p>No results yet.</p>

    return (
        <div>
            {results.map((company) => (
                <div key={company.id} className="border rounded p-3 mb-3 shadow-sm">
                    <h2 className="text-lg font-semibold">{company.name}</h2>
                    {company.numbers.length ? (
                        <ul>
                            {company.numbers.map((n: any) => (
                                <li key={n.id}>
                                    {n.number} ({n.country}) {n.verified? "✅" : "❌"}
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p>No numbers yet.</p>
                    )}
                </div>    
            ))}
        </div>
    );
}

export default ResultsList