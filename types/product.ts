//---MAIN------------------------------------------------
export type Product = {
  id: string;
  brand: string;
  name: string;
  basePrice: number;
  imageUrl: string;
};

export type ProductDetail = Product & {
  description: string;
  rating: number;
  specs: Specs;
  colorOptions: ColorOption[];
  storageOptions: StorageOption[];
  similarProducts: Product[];
};

export type CartItem = {
  productId: string;
  brand: string;
  name: string;
  storage: string;
  color: string;
  imageUrl: string;
  price: number;
  quantity: number;
};
//---OTHERS----------------------------------------------
export type Specs = {
  battery: string;
  mainCamera: string;
  os: string;
  processor: string;
  resolution: string;
  screen: string;
  screenRefreshRate: string;
  selfieCamera: string;
};

export type ColorOption = {
  name: string;
  hexCode: string;
  imageUrl: string;
};

export type StorageOption = {
  capacity: string;
  price: number;
};

export type SimilarProduct = {
  id: string;
  brand: string;
  name: string;
  basePrice: number;
  imageUrl: string;
};
