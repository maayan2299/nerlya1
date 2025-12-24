import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { supabaseUrl } from '../lib/supabase'

export default function HomePage() {
  const [scrolled, setScrolled] = useState(false)

  const categories = [
    { id: 'tehilim', title: 'תהילים', fileName: 'tehilim.png' },
    { id: 'sidurim', title: 'סידורים', fileName: 'sidurim.png' },
    { id: 'berachonim', title: 'ברכונים', fileName: 'berachonim.png' },
    { id: 'tallit-covers', title: 'כיסוי טלית ותפילין', fileName: 'tallit.png' },
    { id: 'natlot', title: 'נטלות', fileName: 'natlot.png' },
    { id: 'candlesticks', title: 'פמוטים', fileName: 'candlesticks.png' },
    { id: 'wine-cups', title: 'כוסות יין', fileName: 'wine.png' },
    { id: 'salt-shakers', title: 'מלחיות', fileName: 'salt.png' },
    { id: 'havdalah', title: 'סט הבדלה', fileName: 'havdalah.png' },
    { id: 'machzorim', title: 'ספרי מחזור', fileName: 'machzorim.png' },
    { id: 'other', title: 'מוצרים נוספים', fileName: 'other.png' }
  ]

  const baseUrl = supabaseUrl.endsWith('/') ? supabaseUrl.slice(0, -1) : supabaseUrl
  const mainBannerUrl = `${baseUrl}/storage/v1/object/public/banners/banner.png`

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      
      {/* פס הכרזה עליון - פונט משודרג */}
      <div className="bg-gray-50 text-gray-800 py-3 text-center border-b border-gray-200">
        <span className="text-sm font-medium tracking-wider">
          נר־ליה – אור של קדושה בכל בית ✨
        </span>
      </div>

      {/* Header - עיצוב משודרג */}
      <header 
        className={`sticky top-0 z-50 border-b shadow-lg transition-all duration-500 ${
          scrolled 
            ? 'bg-black border-black' 
            : 'bg-white border-gray-200'
        }`}
      >
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex justify-between items-center py-6">
            
            {/* לוגו - פונט יוקרתי */}
            <Link to="/" className="flex-shrink-0">
              <h1 
                className={`text-4xl font-bold tracking-widest transition-colors duration-300 ${
                  scrolled ? 'text-white' : 'text-black'
                }`}
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                נר-ליה
              </h1>
            </Link>

            {/* קטגוריות - פונט משודרג ומרווחים טובים יותר */}
            <nav className="hidden lg:block flex-1 px-16">
              <div className="grid grid-cols-6 gap-x-8 gap-y-3 text-center">
                {categories.map((cat) => (
                  <Link 
                    key={cat.id} 
                    to={`/category/${cat.id}`}
                    className={`text-sm font-semibold transition-all duration-300 whitespace-nowrap tracking-wide ${
                      scrolled 
                        ? 'text-gray-300 hover:text-white' 
                        : 'text-gray-700 hover:text-black'
                    }`}
                  >
                    {cat.title}
                  </Link>
                ))}
              </div>
            </nav>

            {/* אייקונים - מרווחים משודרגים */}
            <div className="flex gap-6 items-center flex-shrink-0">
              <button 
                className={`p-2.5 transition-all duration-300 hover:scale-110 ${
                  scrolled 
                    ? 'text-gray-300 hover:text-white' 
                    : 'text-gray-700 hover:text-black'
                }`}
                aria-label="חיפוש"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              <button 
                className={`p-2.5 transition-all duration-300 hover:scale-110 relative ${
                  scrolled 
                    ? 'text-gray-300 hover:text-white' 
                    : 'text-gray-700 hover:text-black'
                }`}
                aria-label="עגלת קניות"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span 
                  className={`absolute -top-1 -right-1 text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold ${
                    scrolled 
                      ? 'bg-white text-black' 
                      : 'bg-black text-white'
                  }`}
                >
                  0
                </span>
              </button>
            </div>
          </div>

          {/* תפריט נייד - פונט משודרג */}
          <div className="lg:hidden pb-5 border-t border-gray-100 pt-4">
            <div className="grid grid-cols-3 gap-4 text-center">
              {categories.map((cat) => (
                <Link 
                  key={cat.id} 
                  to={`/category/${cat.id}`}
                  className={`text-sm font-semibold transition-colors py-2 tracking-wide ${
                    scrolled 
                      ? 'text-gray-300 hover:text-white' 
                      : 'text-gray-700 hover:text-black'
                  }`}
                >
                  {cat.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* באנר ראשי - אותה תמונה! */}
      <section className="w-full">
        <img 
          src={mainBannerUrl} 
          alt="נר-ליה" 
          className="w-full h-auto object-contain" 
          style={{ maxHeight: '70vh' }} 
        />
      </section>

      {/* סליידר קטגוריות - מרווחים משודרגים + פונט יוקרתי */}
      <section className="max-w-7xl mx-auto px-8 py-16">
        <h2 
          className="text-center text-4xl font-bold mb-14 text-black tracking-wide" 
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          הקטגוריות שלנו
        </h2>
        
        <div className="flex gap-6 overflow-x-auto pb-8 no-scrollbar">
          {categories.map((cat) => (
            <Link 
              key={cat.id} 
              to={`/category/${cat.id}`} 
              className="min-w-[220px] md:min-w-[260px] relative group cursor-pointer"
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-xl relative bg-gray-50">
                <img 
                  src={`${baseUrl}/storage/v1/object/public/categories/${cat.fileName}`} 
                  alt={cat.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent group-hover:from-black/70 transition-all duration-300" />
                
                <div className="absolute bottom-5 right-5 left-5 flex justify-between items-end z-20">
                  <h3 
                    className="text-white text-xl font-semibold drop-shadow-lg tracking-wide" 
                    style={{ fontFamily: "'Heebo', sans-serif" }}
                  >
                    {cat.title}
                  </h3>
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-all duration-300">
                    <svg className="w-5 h-5 text-black transform rotate-180" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* פיד אינסטגרם - פונטים משודרגים + מרווחים */}
      <section className="relative max-w-7xl mx-auto px-8 py-20 bg-white overflow-hidden">
        
        {/* כותרת - פונט יוקרתי */}
        <div className="absolute top-8 right-8 z-10">
          <h2 
            className="text-5xl md:text-6xl font-bold text-black tracking-wider" 
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            עקבו אחרינו
          </h2>
        </div>

        {/* שם המשתמש - פונט משודרג */}
        <div className="absolute bottom-8 left-8 z-10">
          <a 
            href="https://instagram.com/nerlya_judaica" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-3xl md:text-4xl font-light text-black hover:text-gray-600 transition-colors tracking-wide"
          >
            @nerlya_judaica
          </a>
        </div>

        {/* גלריית תמונות + מוקאפ טלפון - מרווחים משודרגים */}
        <div className="flex items-center justify-center gap-6 overflow-visible">
          
          {/* תמונות שמאל - מרווחים גדולים יותר */}
          <div className="flex gap-5 overflow-x-auto no-scrollbar pb-6">
            <div className="w-[180px] md:w-[200px] aspect-square bg-gray-100 rounded-2xl overflow-hidden flex-shrink-0 shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <img 
                src={`${baseUrl}/storage/v1/object/public/instagram/post1.jpg`}
                alt="Instagram 1"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="w-[180px] md:w-[200px] aspect-square bg-gray-100 rounded-2xl overflow-hidden flex-shrink-0 shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <img 
                src={`${baseUrl}/storage/v1/object/public/instagram/post2.jpg`}
                alt="Instagram 2"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="w-[180px] md:w-[200px] aspect-square bg-gray-100 rounded-2xl overflow-hidden flex-shrink-0 shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <img 
                src={`${baseUrl}/storage/v1/object/public/instagram/post3.jpg`}
                alt="Instagram 3"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          {/* מוקאפ טלפון - אותו עיצוב! */}
          <div className="hidden lg:flex justify-center items-center flex-shrink-0 relative z-20">
            <div className="relative">
              <div className="w-[280px] h-[560px] bg-black rounded-[45px] p-3.5 shadow-2xl">
                <div className="w-full h-full bg-white rounded-[38px] overflow-hidden relative">
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-36 h-6 bg-black rounded-b-3xl z-30"></div>
                  
                  <div className="w-full h-full bg-white pt-12 px-5">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-[2px]">
                          <div className="w-full h-full rounded-full bg-white"></div>
                        </div>
                        <span className="text-sm font-semibold tracking-wide">nerlya_judaica</span>
                      </div>
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <circle cx="12" cy="5" r="1.5"/>
                        <circle cx="12" cy="12" r="1.5"/>
                        <circle cx="12" cy="19" r="1.5"/>
                      </svg>
                    </div>

                    <div className="w-full aspect-square bg-gray-100 rounded-md mb-4 overflow-hidden">
                      <img 
                        src={`${baseUrl}/storage/v1/object/public/instagram/post4.jpg`}
                        alt="Instagram post"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex items-center justify-between mb-2">
                      <div className="flex gap-4">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
                        </svg>
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/>
                        </svg>
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
                        </svg>
                      </div>
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z"/>
                      </svg>
                    </div>

                    <div className="text-xs">
                      <p className="font-bold mb-1 tracking-wide">174 likes</p>
                      <p className="text-gray-600 leading-relaxed">
                        <span className="font-bold text-black">nerlya_judaica</span> תשמישי קדושה מהממים לבית שלכם ✨
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* תמונות ימין - מרווחים גדולים יותר */}
          <div className="flex gap-5 overflow-x-auto no-scrollbar pb-6">
            <div className="w-[180px] md:w-[200px] aspect-square bg-gray-100 rounded-2xl overflow-hidden flex-shrink-0 shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <img 
                src={`${baseUrl}/storage/v1/object/public/instagram/post5.jpg`}
                alt="Instagram 5"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="w-[180px] md:w-[200px] aspect-square bg-gray-100 rounded-2xl overflow-hidden flex-shrink-0 shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <img 
                src={`${baseUrl}/storage/v1/object/public/instagram/post6.jpg`}
                alt="Instagram 6"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

        </div>
      </section>

      {/* יתרונות שירות - פונטים משודרגים */}
      <section className="bg-gray-50 border-y border-gray-200 py-14">
        <div className="max-w-6xl mx-auto px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            <div className="flex flex-col items-center text-center">
              <div className="mb-4">
                <svg className="w-10 h-10 text-gray-800" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24">
                  <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <h3 className="text-sm font-bold mb-2 tracking-wide">איכות גבוהה</h3>
              <p className="text-xs text-gray-600 max-w-[160px] leading-relaxed">תשמישי קדושה איכותיים לכל בית</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-4">
                <svg className="w-10 h-10 text-gray-800" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24">
                  <path d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <h3 className="text-sm font-bold mb-2 tracking-wide">שירות לקוחות</h3>
              <p className="text-xs text-gray-600 max-w-[160px] leading-relaxed">זמינים כאן לכל שאלה</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-4">
                <svg className="w-10 h-10 text-gray-800" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24">
                  <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-sm font-bold mb-2 tracking-wide">תשלום מאובטח</h3>
              <p className="text-xs text-gray-600 max-w-[160px] leading-relaxed">בכל דרך שנוחה לך</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 text-2xl font-light text-gray-800">₪</div>
              <h3 className="text-sm font-bold mb-2 tracking-wide">משלוח חינם</h3>
              <p className="text-xs text-gray-600 max-w-[160px] leading-relaxed">מעל 400 ₪</p>
            </div>
          </div>
        </div>
      </section>

      {/* כפתור WhatsApp - גדול יותר */}
      <a 
        href="https://wa.me/972533398588" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="fixed bottom-8 left-8 z-50 bg-[#25D366] text-white rounded-full p-4 shadow-2xl hover:scale-110 transition-transform duration-300"
      >
        <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
      </a>

      <style dangerouslySetInnerHTML={{ __html: `
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />
    </div>
  )
}