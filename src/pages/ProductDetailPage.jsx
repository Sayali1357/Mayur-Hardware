import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, SearchX } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import ProductDetails from '../components/ProductDetails';

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === id || p.code === id);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4 py-16 bg-[#F4F5F7]">
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center max-w-md w-full shadow-sm">
          <div className="w-14 h-14 rounded-2xl bg-[#F4F5F7] text-[#26384C] flex items-center justify-center mx-auto mb-4">
            <SearchX className="w-7 h-7" />
          </div>
          <h1 className="text-xl font-extrabold text-[#26384C]">Product Not Found</h1>
          <p className="text-sm text-[#222222]/70 mt-2">
            We could not find a product matching &ldquo;{id}&rdquo; in our catalogue.
          </p>
          <Link
            to="/products"
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#26384C] text-white font-semibold text-sm hover:bg-[#1B2938] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Products</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F5F7]">
      <ProductDetails product={product} />
    </div>
  );
}
