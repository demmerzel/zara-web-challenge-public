import {ProductDetail} from "@/types/product"
import "./css/SpecificationsLayer.css";
//----------------------------------------------------
type Props = {
  product: ProductDetail;
};
//----------------------------------------------------
const specLabels: Record<string, string> = {
  screen: "Screen",
  processor: "Processor",
  battery: "Battery",
  mainCamera: "Main Camera",
  selfieCamera: "Selfie Camera",
  os: "OS",
  resolution: "Resolution",
  screenRefreshRate: "Screen Refresh Rate",
};
//----------------------------------------------------
function formatSpecLabel(key: string) {
  return specLabels[key] ?? key.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase());
}
//----------------------------------------------------
export default function SpecificationsLayer({ product }: Props) {
  const { specs } = product;

  if (!specs) return null;

  return (
    <div className="specificationsLayer-container">
      <h2 className="title">Specifications</h2>

      <div className="specsCols border-t">
        <span className="tag">Brand</span>
        <span className="content">{product.brand}</span>
      </div>

      <div className="specsCols">
        <span className="tag">Name</span>
        <span className="content">{product.name}</span>
      </div>

      <div className="specsCols">
        <span className="tag">Description</span>
        <span className="content">{product.description}</span>
      </div>

      {Object.entries(specs).map(([key, value]) => (
        <div key={key} className="specsCols">
          <span className="tag">{formatSpecLabel(key)}</span>
          <span className="content">{value}</span>
        </div>
      ))}
    </div>
  );
}
