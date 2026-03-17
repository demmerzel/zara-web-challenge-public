import "./css/LoadingSpinner.css"
//----------------------------------------------------
export default function LoadingSpinner() {
    return (
        <div
            className="loadingSpinner-container"
            role="status"
            aria-label="Cargando productos"
        >
            <div className="loadingSpinner-wrapper">
                <div className="loadingSpinner-icon" />
            </div>
        </div>
    );
}