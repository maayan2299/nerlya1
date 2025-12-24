import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getProductById, getImageUrl } from '../lib/products'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedVariant, setSelectedVariant] = useState(null)
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)

  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true)
        const data = await getProductById(id)
        if (!data) {
          setError('Product not found')
          return
        }
        setProduct(data)
        if (data.variants && data.variants.length > 0) {
          setSelectedVariant(data.variants[0])
        }
      } catch (err) {
        console.error('Failed to fetch product:', err)
        setError('Failed to load product. Please try again later.')
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      fetchProduct()
    }
  }, [id])

  const getAllImages = () => {
    const images = []
    if (product?.main_image_url) {
      images.push(getImageUrl(product.main_image_url))
    }
    if (product?.gallery && product.gallery.length > 0) {
      product.gallery.forEach((item) => {
        if (item.image_url) {
          images.push(getImageUrl(item.image_url))
        }
      })
    }
    return images.filter(Boolean)
  }

  const images = product ? getAllImages() : []
  const mainImage = images[selectedImageIndex] || images[0]

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black mx-auto mb-4"></div>
          <p className="text-gray-500 text-sm">טוען...</p>
        </div>
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <p className="text-red-500 mb-6 text-lg">{error || 'המוצר לא נמצא'}</p>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-3 bg-black text-white hover:bg-gray-800 transition-colors duration-300 text-sm tracking-wide"
          >
            חזרה לדף הבית
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-50 backdrop-blur-sm bg-white/95">
        <div className="max-w-7xl mx-auto px-6 py-4 md:py-6">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate('/')}
              className="text-black hover:text-gray-600 transition-colors duration-300 text-sm md:text-base tracking-wide"
            >
              ← חזרה לאוסף
            </button>
            <h1 className="font-serif text-xl md:text-2xl text-black tracking-tight">
              נר-ליה
            </h1>
            <div className="w-24 md:w-32"></div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* תמונות - צד ימין */}
          <div>
            {/* תמונה ראשית - קטנה יותר */}
            <div className="aspect-square bg-gray-50 mb-6 overflow-hidden border border-gray-200 max-w-md mx-auto">
              {mainImage ? (
                <img
                  src={mainImage}
                  alt={product.name || 'Product'}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-300">
                  <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              )}
            </div>
            
            {/* תמונות ממוזערות */}
            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-3 md:gap-4 max-w-md mx-auto">
                {images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`aspect-square overflow-hidden border-2 transition-all duration-300 ${
                      selectedImageIndex === index
                        ? 'border-black'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} - תצוגה ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* פרטי מוצר - צד שמאל */}
          <div className="flex flex-col">
            <h2 className="font-serif text-3xl md:text-4xl text-black mb-6 tracking-tight leading-tight">
              {product.name || 'מוצר ללא שם'}
            </h2>
            
            {/* מחיר בשחור */}
            {product.price && (
              <p className="font-serif text-3xl md:text-4xl text-black mb-8 font-semibold tracking-tight">
                ₪{parseFloat(product.price).toLocaleString('he-IL')}
              </p>
            )}

            {/* תיאור - בלי כותרת "Description" */}
            {product.description && (
              <div className="mb-8 md:mb-10">
                <div className="w-12 h-px bg-black mb-4"></div>
                <p className="text-gray-600 leading-relaxed whitespace-pre-line text-sm md:text-base">
                  {product.description}
                </p>
              </div>
            )}

            {/* וריאנטים */}
            {product.variants && product.variants.length > 0 && (
              <div className="mb-8 md:mb-10">
                <h3 className="font-serif text-lg md:text-xl text-black mb-4 tracking-tight">אפשרויות</h3>
                <div className="w-12 h-px bg-black mb-4"></div>
                <div className="space-y-3">
                  {product.variants.map((variant) => (
                    <button
                      key={variant.id}
                      onClick={() => setSelectedVariant(variant)}
                      className={`w-full text-right p-4 md:p-5 border-2 transition-all duration-300 ${
                        selectedVariant?.id === variant.id
                          ? 'border-black bg-gray-50'
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          {variant.name && (
                            <p className="font-serif text-black font-semibold text-base md:text-lg">
                              {variant.name}
                            </p>
                          )}
                          {variant.description && (
                            <p className="text-gray-500 text-sm mt-1">
                              {variant.description}
                            </p>
                          )}
                        </div>
                        {variant.price && (
                          <p className="font-serif text-black font-semibold text-lg md:text-xl">
                            ₪{parseFloat(variant.price).toLocaleString('he-IL')}
                          </p>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* מק"ט */}
            {product.sku && (
              <div className="mb-6 text-sm text-gray-500">
                <span className="font-semibold">מק"ט:</span> {product.sku}
              </div>
            )}

            {/* כפתור הוסף לסל - בעברית */}
            <button className="w-full bg-black text-white py-4 md:py-5 px-8 font-serif text-base md:text-lg hover:bg-gray-800 transition-colors duration-300 tracking-wide mt-auto">
              הוסף לסל
            </button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 mt-24 py-12 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} נר-ליה. כל הזכויות שמורות.</p>
        </div>
      </footer>
    </div>
  )
}