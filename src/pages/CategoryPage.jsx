import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { supabaseUrl } from '../lib/supabase'
import { getProducts, getImageUrl } from '../lib/products'  // הוספתי getImageUrl

export default function CategoryPage() {
  const { id } = useParams()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  // רשימת כל הקטגוריות לסרגל העליון
  const categories = [
    { id: 'tehilim', name: 'תהילים' },
    { id: 'sidurim', name: 'סידורים' },
    { id: 'berachonim', name: 'ברכונים' },
    { id: 'tallit-covers', name: 'כיסוי טלית ותפילין' },
    { id: 'natlot', name: 'נטלות' },
    { id: 'candlesticks', name: 'פמוטים' },
    { id: 'wine-cups', name: 'כוסות יין' },
    { id: 'salt-shakers', name: 'מלחיות' },
    { id: 'havdalah', name: 'סט הבדלה' },
    { id: 'machzorim', name: 'ספרי מחזור' },
    { id: 'other', name: 'מוצרים נוספים' }
  ]

  const currentCategory = categories.find(c => c.id === id)

  useEffect(() => {
    async function fetchCategoryProducts() {
      setLoading(true)
      try {
        const allProducts = await getProducts()
        // סינון לפי שם הקטגוריה המדויק
        const filtered = allProducts.filter(p => p.category === currentCategory?.name)
        setProducts(filtered)
      } catch (error) {
        console.error("שגיאה בטעינה:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchCategoryProducts()
  }, [id, currentCategory])

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* סרגל עליון עם כל הקטגוריות */}
      <header className="border-b border-gray-100 bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-center py-6">
             <Link to="/" className="text-2xl font-serif font-bold tracking-widest text-black">נר-ליה</Link>
          </div>
          <nav className="flex justify-start md:justify-center gap-4 md:gap-8 py-4 overflow-x-auto no-scrollbar border-t border-gray-50">
            {categories.map((cat) => (
              <Link 
                key={cat.id} 
                to={`/category/${cat.id}`}
                className={`text-[14px] whitespace-nowrap transition-all pb-2 ${id === cat.id ? 'text-black font-bold border-b-2 border-black' : 'text-gray-400 hover:text-black'}`}
              >
                {cat.name}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-serif text-black mb-2">{currentCategory?.name}</h2>
          <div className="h-[1px] w-12 bg-black mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-12">
          {products.map((product) => {
            // התיקון - שימוש ב-main_image_url ובפונקציה getImageUrl
            const imgUrl = product.main_image_url 
              ? getImageUrl(product.main_image_url)
              : '';

            return (
              <div key={product.id} className="group relative">
                {/* אייקון עגלה עגול לבן */}
                <button 
                  className="absolute top-3 left-3 w-9 h-9 bg-white shadow-md rounded-full flex items-center justify-center z-20 border border-gray-100 hover:bg-black hover:text-white transition-all"
                  onClick={(e) => {
                    e.preventDefault();
                    alert(`הוספת לסל: ${product.name}`);
                  }}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </button>

                <Link to={`/product/${product.id}`} className="block">
                  <div className="aspect-square bg-[#f9f9f9] rounded-lg overflow-hidden mb-4 border border-gray-50">
                    <img 
                      src={imgUrl} 
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="text-right px-1">
                    <h3 className="text-[14px] text-gray-800 font-medium mb-1">{product.name}</h3>
                    <p className="text-[15px] font-bold text-black">₪{product.price}</p>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>

        {/* הודעה אם אין מוצרים בקטגוריה */}
        {!loading && products.length === 0 && (
          <div className="text-center py-24 text-gray-300 font-serif italic">
            המוצרים בקטגוריה זו יעלו בקרוב...
          </div>
        )}
      </main>
    </div>
  )
}