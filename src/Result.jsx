export default function Result({ title, year, handleRestart, children }) {
    return (
        <section className="result">
            <h2>{title} ({year})</h2>
            <p>
                {children}
            </p>
            <button onClick={handleRestart}>Go again</button>
        </section>
    )
}