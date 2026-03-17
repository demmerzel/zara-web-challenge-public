"use client";
//----------------------------------------------------
import "./css/StorageOptionsLayer.css"
//----------------------------------------------------
type StorageOption = {
  capacity: string;
  price: number;
};
//----------------------------------------------------
type Props = {
  options?: StorageOption[];
  selectedOption: StorageOption | null;
  onSelect: (option: StorageOption) => void;
};
//----------------------------------------------------
export default function StorageOptionsLayer({
  options,
  selectedOption,
  onSelect,
}: Props) {
  if (!options?.length) return null;

  return (
    <div className="storageOptionsLayer-container">
      <p className="title">
        Storage ¿How much space do you need?
      </p>

      <div className="storageButtons-wrapper">
        {options.map((option) => {
          const isSelected = selectedOption?.capacity === option.capacity;

          return (
            <button
              key={option.capacity}
              type="button"
              onClick={() => onSelect(option)}
              className={`storageButton ${
                isSelected ? "selected" : ""
              }`}
            >
              <span className="text">{option.capacity}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}