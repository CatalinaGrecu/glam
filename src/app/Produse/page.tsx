import { getCategorii, getSubcategorii } from "../lib/db";

import { CategorieProduse } from "../types/CategorieProduse";
import { SubcategorieProduse } from "../types/SubcategorieProduse";

import ProductGrid from "../ui/produse/productGrid";

type Props = {
  params: {};
  searchParams: { [key: string]: string | undefined };
};

export default async function Produs(props: Props) {
  const searchParams = props.searchParams;

  var categorii: CategorieProduse[] = [];
  var subcategorii: SubcategorieProduse[] = [];

  await getCategorii().then((c) => {
    categorii = c;
  });

  await getSubcategorii().then((s) => {
    subcategorii = s;
  });

  var filtru: string | null =
    searchParams["filter"] == undefined ? null : searchParams["filter"];
  var idCategorie: number | null =
    searchParams["categorie"] == undefined
      ? null
      : Number.parseInt(searchParams["categorie"]);
  var idSubcategorie: number | null =
    searchParams["subcategorie"] == undefined
      ? null
      : Number.parseInt(searchParams["subcategorie"]);
  var currentPage: number =
    searchParams["page"] == undefined
      ? 1
      : Number.parseInt(searchParams["page"]);

  if (idCategorie != null) {
    var categorie = categorii.find((c) => c.IdCategorie == idCategorie);
    subcategorii = subcategorii.filter((s) => s.IdCategorie == idCategorie);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-100 relative">
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-pink-300 to-purple-300 rounded-full opacity-20 blur-xl"></div>
        <div className="absolute top-1/3 right-20 w-24 h-24 bg-gradient-to-r from-purple-300 to-indigo-300 rounded-full opacity-20 blur-xl"></div>
        <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-gradient-to-r from-rose-300 to-pink-300 rounded-full opacity-20 blur-xl"></div>
      </div>

      <div className="relative flex flex-row justify-center max-w-7xl mx-auto px-4 py-8">
        {/* Filters Sidebar */}
        <div className="w-1/4 pr-8">
          {/* Filter Header */}
          <div className="mb-6 py-8">
            <h2 className="text-3xl font-serif font-bold bg-gradient-to-r from-purple-600 via-pink-500 to-rose-500 bg-clip-text text-transparent flex items-center space-x-2">
              <span>🎨</span>
              <span>Filtre</span>
            </h2>
          </div>

          {/* Filter Container */}
          <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 shadow-lg border border-white/50 relative overflow-hidden">
            {/* Background gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-50/30 via-pink-50/30 to-rose-50/30 opacity-60"></div>

            <div className="relative z-10 space-y-8">
              {/* Categories Section */}
              <div>
                <h3 className="text-xl font-serif font-bold text-gray-800 mb-4 flex items-center space-x-2">
                  <span className="text-purple-500"></span>
                  <span>Categorii</span>
                </h3>
                <div className="space-y-2">
                  {categorii.map((categorie) => {
                    const isActive = idCategorie == categorie.IdCategorie;
                    return (
                      <a
                        key={categorie.IdCategorie}
                        href={"/Produse?categorie=" + categorie.IdCategorie}
                        className={`block px-4 py-3 rounded-2xl transition-all duration-300 transform hover:scale-105 ${
                          isActive
                            ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg font-semibold"
                            : "bg-white/60 text-gray-700 hover:bg-white/80 hover:text-purple-600 hover:shadow-md"
                        }`}
                      >
                        <span className="flex items-center justify-between">
                          <span>{categorie.Denumire}</span>
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Subcategories Section */}
              {subcategorii.length > 0 && (
                <div>
                  <h3 className="text-xl font-serif font-bold text-gray-800 mb-4 flex items-center space-x-2">
                    <span>Subcategorii</span>
                  </h3>
                  <div className="space-y-2">
                    {subcategorii.map((subcategorie) => {
                      const isActive =
                        idSubcategorie == subcategorie.IdSubcategorie;
                      return (
                        <a
                          key={subcategorie.IdSubcategorie}
                          href={
                            "/Produse?categorie=" +
                            subcategorie.IdCategorie +
                            "&subcategorie=" +
                            subcategorie.IdSubcategorie
                          }
                          className={`block px-4 py-3 rounded-2xl transition-all duration-300 transform hover:scale-105 ${
                            isActive
                              ? "bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg font-semibold"
                              : "bg-white/60 text-gray-700 hover:bg-white/80 hover:text-purple-600 hover:shadow-md"
                          }`}
                        >
                          <span className="flex items-center justify-between">
                            <span>{subcategorie.Denumire}</span>
                          </span>
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Clear Filters Button */}
              {(filtru != null ||
                idCategorie != null ||
                idSubcategorie != null) && (
                <div className="pt-4 border-t border-purple-200/50">
                  <a
                    href={"/Produse"}
                    className="block w-full px-6 py-3 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 font-semibold rounded-2xl hover:from-purple-100 hover:to-pink-100 hover:text-purple-600 transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg text-center"
                  >
                    <span className="flex items-center justify-center space-x-2">
                      <span>🗑️</span>
                      <span>Șterge toate filtrele</span>
                    </span>
                  </a>
                </div>
              )}
            </div>

            {/* Decorative elements */}
            <div className="absolute top-4 right-4 w-3 h-3 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-60"></div>
            <div className="absolute bottom-6 left-4 w-2 h-2 bg-gradient-to-r from-pink-400 to-rose-400 rounded-full opacity-40"></div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 min-w-0">
          <div className="relative px-1 m-0">
            <form
              method={"GET"}
              action={
                "/Produse?" +
                (idCategorie != null ? "" : "&categorie=" + idCategorie) +
                (idSubcategorie != null
                  ? ""
                  : "&subcategorie=" + idSubcategorie)
              }
            >
              {/* Search Container */}
              <div className="relative group">
                {/* Background decorative elements */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-3xl blur-sm group-focus-within:blur-md transition-all duration-300"></div>

                {/* Search Icon */}
                <div className="absolute left-6 top-1/2 transform -translate-y-1/2 text-purple-400 group-focus-within:text-purple-600 transition-colors duration-300 z-30">
                  <span className="text-xl">🔍</span>
                </div>

                {/* Search Input */}
                <input
                  className="relative w-full h-14 pl-16 pr-6 bg-white/80 backdrop-blur-md border border-purple-200/50 rounded-3xl text-black placeholder-gray-500 
                  focus:outline-none focus:ring-2 focus:ring-purple-400/50 focus:border-transparent focus:bg-white/90
                  hover:bg-white/90 hover:border-purple-300/60 hover:shadow-lg
                  transition-all duration-300 shadow-md
                  font-medium text-lg z-20"
                  type="text"
                  placeholder={filtru ?? "Caută produsele tale preferate..."}
                  name="filter"
                />

                {/* Gradient border overlay */}
                <div
                  className="absolute inset-0 rounded-3xl bg-gradient-to-r from-purple-600 to-pink-500 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none z-10"
                  style={{
                    background: "linear-gradient(90deg, #9333ea, #ec4899)",
                    padding: "2px",
                    borderRadius: "24px",
                  }}
                >
                  <div className="w-full h-full bg-white rounded-3xl"></div>
                </div>
              </div>
            </form>
          </div>

          {/* Spacing between search bar and products */}
          <div className="h-8 lg:h-12"></div>

          <ProductGrid
            filter={filtru}
            idCategorie={idCategorie}
            idSubcategorie={idSubcategorie}
            page={currentPage}
          />
        </div>
      </div>
    </div>
  );
}
