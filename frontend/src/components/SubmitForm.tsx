import { useState } from "react";

function SubmitForm() {
    //TODO: check what's the deal with these 4 lines
    const [company, setCompany] = useState(""),
    const [number, setNumber] = useState(""),
    const [country, setCountry] = useState(""),
    const [message, setMessage] = useState(""),

    const handleSubmit = async (e: React.FormEvent) => {
        //TODO: what does this preventDefault do?
        e.preventDefault();
        const res = await fetch("http://localhost:5000/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ company, number, country })
        });

        const data = await res.json();
        setMessage(data.message);
    };

    return (
        <form onSubmit ={handleSubmit} className="space-y-2">
            <h2 className="text-lg font-semibold">Submit a phone number</h2>
            <input
                className="border p-2 w-full"
                type="text"
                placeholder="Company name"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
            />
            <input
                className="border p-2 w-full"
                type="text"
                placeholder="Phone number"
                value={number}
                onChange={(e) => setNumber(e.target.value)}
            />
            <input
                className="border p-2 w-full",
                type="text",
                placeholder="Country code (e.g. NL)",
                value={country},
                onChange={(e) => setCountry(e.target.value)}
            />
            <button className="bg-green-500 text-white px-4 py-2 rounded" type="submit">
                Submit
            </button>
            {message && <p className="text-sm text-gray-700">{message}</p>}
        </form>
    );
}

export default SubmitForm;