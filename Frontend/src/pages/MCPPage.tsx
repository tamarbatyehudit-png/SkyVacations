import { useState } from "react";
import "./MCPPage.css";

type MCPResponse = {
    answer: string;
    sql?: string;
};

const sampleQuestions = [
    "How many active vacations are there right now?",
    "What is the average vacation price?",
    "Show the most expensive vacation.",
];

export default function MCPPage() {
    const [question, setQuestion] = useState("");
    const [answer, setAnswer] = useState("");
    const [sql, setSql] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    async function handleSubmit(e: React.SyntheticEvent) {
        e.preventDefault();

        if (!question.trim()) {
            setError("Please enter a database question.");
            setAnswer("");
            setSql("");
            return;
        }

        try {
            setIsLoading(true);
            setError("");
            setAnswer("");
            setSql("");

            const response = await fetch("http://localhost:4000/api/mcp/ask", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ question }),
            });

            if (!response.ok) {
                throw new Error("Failed to get a response from the server.");
            }

            const data: MCPResponse = await response.json();

            setAnswer(data.answer || "No answer was returned.");
            setSql(data.sql || "");
        } catch (err: unknown) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError("Something went wrong.");
            }
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="MCPPage">
            <div className="mcp-box">
                <p className="mcp-title">Ask the Database</p>

                <p className="mcp-subtitle">
                    Ask a question about the vacation data in plain language.
                </p>

                <form onSubmit={handleSubmit} className="mcp-form">
                    <label htmlFor="question" className="mcp-label">
                        Your question
                    </label>

                    <textarea
                        id="question"
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        placeholder="Example: How many active vacations are there right now?"
                        rows={5}
                        className="mcp-textarea"
                    />

                    <button type="submit" className="mcp-button" disabled={isLoading}>
                        {isLoading ? "Asking..." : "Ask"}
                    </button>
                </form>

                <div className="mcp-samples">
                    {sampleQuestions.map((sample) => (
                        <button
                            key={sample}
                            type="button"
                            className="sample-chip"
                            onClick={() => setQuestion(sample)}
                        >
                            {sample}
                        </button>
                    ))}
                </div>

                {error && <div className="mcp-message error-message">{error}</div>}

                {(answer || sql) && (
                    <div className="mcp-result">
                        <p className="result-label">Answer</p>
                        <p className="result-text">{answer}</p>

                        {sql && (
                            <>
                                <p className="result-label sql-label">Generated SQL</p>
                                <pre className="sql-box">{sql}</pre>
                            </>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}