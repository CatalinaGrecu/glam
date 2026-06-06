import Link from "next/link";
import { Produs } from "@/app/types/Produs";
import { getProduse } from "@/app/lib/db";
import Product from "@/app/ui/product";

const ProductGrid: React.FC<{
  filter: string | null;
  idCategorie: number | null;
  idSubcategorie: number | null;
  page?: number;
}> = async ({ filter, idCategorie, idSubcategorie, page = 1 }) => {   

  var produse: Produs[] = [];

  await getProduse().then((p) => {
    p.map((produs) => {
      if (idCategorie != null && produs.IdCategorie != idCategorie) {
        return;
      }
      if (idSubcategorie != null && produs.IdSubcategorie != idSubcategorie) {
        return;
      }
      if (
        filter != null &&
        !produs.Denumire.toLowerCase().includes(filter.toLowerCase())
      ) {
        return;
      }
      produse.push(produs);
    });
  });

  // Pagination logic
  const PRODUCTS_PER_PAGE = 6;
  const totalProducts = produse.length;
  const totalPages = Math.ceil(totalProducts / PRODUCTS_PER_PAGE);
  const currentPage = Math.max(1, Math.min(page, totalPages));
  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
  const endIndex = startIndex + PRODUCTS_PER_PAGE;
  const currentProducts = produse.slice(startIndex, endIndex);

  // Build URL for pagination
  const buildPageUrl = (pageNum: number) => {
    const params = new URLSearchParams();
    if (filter) params.set("filter", filter);
    if (idCategorie) params.set("categorie", idCategorie.toString());
    if (idSubcategorie) params.set("subcategorie", idSubcategorie.toString());
    if (pageNum > 1) params.set("page", pageNum.toString());
    return `/Produse${params.toString() ? "?" + params.toString() : ""}`;
  };

  if (totalProducts === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-rose-50 via-pink-50 to-purple-100 relative">
        {/* Background decorative elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-pink-300 to-purple-300 rounded-full opacity-20 blur-xl"></div>
          <div className="absolute bottom-20 right-20 w-40 h-40 bg-gradient-to-r from-purple-300 to-indigo-300 rounded-full opacity-20 blur-xl"></div>
        </div>

        <div className="relative text-center space-y-4">
          <div className="text-6xl mb-4">🔍</div>
          <h2 className="text-4xl font-serif font-bold bg-gradient-to-r from-purple-600 via-pink-500 to-rose-500 bg-clip-text text-transparent">
            Niciun produs găsit
          </h2>
          <p className="text-xl text-gray-600 max-w-md mx-auto">
            Ne pare rău, dar nu am găsit produse care să corespundă criteriilor
            tale de căutare.
          </p>
          <div className="pt-4">
            <Link
              href="/Produse"
              className="inline-block px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              Explorează toate produsele
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative bg-gradient-to-br from-rose-50 via-pink-50 to-purple-100 min-h-screen">
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-pink-300 to-purple-300 rounded-full opacity-20 blur-xl"></div>
        <div className="absolute top-1/3 right-20 w-24 h-24 bg-gradient-to-r from-purple-300 to-indigo-300 rounded-full opacity-20 blur-xl"></div>
        <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-gradient-to-r from-rose-300 to-pink-300 rounded-full opacity-20 blur-xl"></div>
        <div className="absolute bottom-10 right-10 w-28 h-28 bg-gradient-to-r from-indigo-300 to-purple-300 rounded-full opacity-20 blur-xl"></div>
      </div>

      <div className="relative container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="fade-in-up text-4xl lg:text-5xl font-serif font-black text-gray-800 leading-tight mb-4">
            Colecția noastră
            <span className="block bg-gradient-to-r from-purple-600 via-pink-500 to-rose-500 bg-clip-text text-transparent mt-2">
              de frumusețe
            </span>
          </h1>
          <p className="fade-in-up fade-in-up-delay-1 text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Descoperă produsele noastre premium, special selectate pentru
            <span className="font-semibold text-purple-600">
              {" "}
              frumusețea ta naturală
            </span>
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {currentProducts.map((produs, index) => (
            <div
              key={produs.IdProdus}
              className="fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <Product produs={produs} />
            </div>
          ))}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center space-x-4 mt-16">
            {/* Previous Button */}
            {currentPage > 1 && (
              <a
                href={buildPageUrl(currentPage - 1)}
                className="px-6 py-3 bg-white/80 backdrop-blur-md border border-purple-200 text-purple-600 font-semibold rounded-full shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center space-x-2"
              >
                <span>←</span>
                <span>Precedenta</span>
              </a>
            )}

            {/* Page Numbers */}
            <div className="flex space-x-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (pageNum) => {
                  const isActive = pageNum === currentPage;
                  const showPage =
                    pageNum === 1 ||
                    pageNum === totalPages ||
                    (pageNum >= currentPage - 1 && pageNum <= currentPage + 1);

                  if (!showPage) {
                    if (
                      pageNum === currentPage - 2 ||
                      pageNum === currentPage + 2
                    ) {
                      return (
                        <span key={pageNum} className="px-2 text-gray-400">
                          ...
                        </span>
                      );
                    }
                    return null;
                  }

                  return (
                    <a
                      key={pageNum}
                      href={buildPageUrl(pageNum)}
                      className={`w-12 h-12 rounded-full flex items-center justify-center font-semibold transition-all duration-300 ${
                        isActive
                          ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-lg transform scale-110"
                          : "bg-white/80 backdrop-blur-md border border-purple-200 text-purple-600 hover:shadow-lg hover:scale-105"
                      }`}
                    >
                      {pageNum}
                    </a>
                  );
                }
              )}
            </div>

            {/* Next Button */}
            {currentPage < totalPages && (
              <a
                href={buildPageUrl(currentPage + 1)}
                className="px-6 py-3 bg-white/80 backdrop-blur-md border border-purple-200 text-purple-600 font-semibold rounded-full shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center space-x-2"
              >
                <span>Următoarea</span>
                <span>→</span>
              </a>
            )}
          </div>
        )}

        {/* Products Info */}
        <div className="text-center mt-8">
          <p className="text-gray-600">
            Afișare {startIndex + 1}-{Math.min(endIndex, totalProducts)} din{" "}
            {totalProducts} produse
          </p>
        </div>

        {/* Bottom spacing */}
        <div className="h-16"></div>
      </div>
    </div>
  );
};

export default ProductGrid;
