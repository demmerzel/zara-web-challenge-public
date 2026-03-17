import "./css/Price.css"
//----------------------------------------------------
export default function Price({ value }: { value: number }) {
    const safeValue = Number.isFinite(value) ? value : 0;
    return (
        <div className="price-container">
            <span>{safeValue.toFixed(0)}</span>
            <span>EUR</span>
        </div>
    );
}