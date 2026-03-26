import MainLayout from '@/Layouts/MainLayout'
import { Link } from '@inertiajs/react'
import { ArrowRight, Star } from 'lucide-react'

const categories = [
    { name: 'Figuras', icon: '🗿', slug: 'figuras' },
    { name: 'Juegos de mesa', icon: '🎲', slug: 'juegos-de-mesa' },
    { name: 'Manga & Cómics', icon: '📚', slug: 'manga-comics' },
    { name: 'Gaming', icon: '🎮', slug: 'gaming' },
    { name: 'Merchandise', icon: '👕', slug: 'merchandise' },
    { name: 'Rol & TCG', icon: '🃏', slug: 'rol-tcg' },
]

const categoryIcons = {
    'figuras': '🗿',
    'juegos-de-mesa': '🎲',
    'manga-comics': '📚',
    'gaming': '🎮',
    'merchandise': '👕',
    'rol-tcg': '🃏',
}

export default function Home({ featured }) {
    return (
        <MainLayout>
            {/* Hero */}
            <section className="relative bg-gradient-to-br from-purple-950 via-gray-950 to-gray-950 py-24 px-6 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(139,92,246,0.15),_transparent_60%)]" />
                <div className="max-w-7xl mx-auto relative">
                    <p className="text-purple-400 text-sm font-semibold tracking-widest uppercase mb-4">Tu tienda friki de confianza</p>
                    <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
                        El universo friki<br />
                        <span className="text-purple-400">en un solo lugar</span>
                    </h1>
                    <p className="text-gray-400 text-lg max-w-xl mb-8">
                        Figuras, juegos de mesa, manga, merchandise y mucho más. Todo lo que necesitas para tu colección.
                    </p>
                    <Link
                        href="/products"
                        className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
                    >
                        Ver catálogo <ArrowRight size={18} />
                    </Link>
                </div>
            </section>

            {/* Featured */}
            {featured.length > 0 && (
                <section className="max-w-7xl mx-auto px-6 py-16">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-xl font-bold flex items-center gap-2">
                            <Star size={18} className="text-yellow-400" fill="currentColor" /> Productos destacados
                        </h2>
                        <Link href="/products" className="text-sm text-purple-400 hover:text-purple-300 transition-colors flex items-center gap-1">
                            Ver todos <ArrowRight size={14} />
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {featured.map(product => (
                            <Link
                                key={product.id}
                                href={`/products/${product.id}`}
                                className="group bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:border-purple-500/40 transition-all"
                            >
                                <div className="aspect-square bg-gradient-to-br from-purple-900/30 to-gray-900 flex items-center justify-center text-5xl">
                                    {categoryIcons[product.category]}
                                </div>
                                <div className="p-4">
                                    <h3 className="text-sm font-semibold text-white leading-snug group-hover:text-purple-300 transition-colors mb-1">{product.name}</h3>
                                    <p className="text-xs text-gray-500 mb-3 line-clamp-2">{product.description}</p>
                                    <span className="text-lg font-bold text-purple-400">{product.price}€</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            {/* Categories */}
            <section className="max-w-7xl mx-auto px-6 py-16">
                <h2 className="text-xl font-bold mb-8">Explorar categorías</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
                    {categories.map(cat => (
                        <Link
                            key={cat.slug}
                            href={`/products?category=${cat.slug}`}
                            className="flex flex-col items-center gap-3 p-5 bg-white/5 hover:bg-white/8 border border-white/10 hover:border-purple-500/40 rounded-xl transition-all text-center group"
                        >
                            <span className="text-3xl">{cat.icon}</span>
                            <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">{cat.name}</span>
                        </Link>
                    ))}
                </div>
            </section>
        </MainLayout>
    )
}
