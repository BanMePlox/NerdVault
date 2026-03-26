import MainLayout from '@/Layouts/MainLayout'
import { router } from '@inertiajs/react'
import { ShoppingCart, Star, ArrowLeft, Package } from 'lucide-react'
import { useState } from 'react'

const categoryLabels = {
    'figuras': 'Figuras',
    'juegos-de-mesa': 'Juegos de mesa',
    'manga-comics': 'Manga & Cómics',
    'gaming': 'Gaming',
    'merchandise': 'Merchandise',
    'rol-tcg': 'Rol & TCG',
}

const categoryIcons = {
    'figuras': '🗿',
    'juegos-de-mesa': '🎲',
    'manga-comics': '📚',
    'gaming': '🎮',
    'merchandise': '👕',
    'rol-tcg': '🃏',
}

export default function Show({ product, flash }) {
    const [quantity, setQuantity] = useState(1)
    const [added, setAdded] = useState(false)

    function addToCart() {
        router.post('/cart', { product_id: product.id, quantity }, {
            preserveScroll: true,
            onSuccess: () => {
                setAdded(true)
                setTimeout(() => setAdded(false), 2000)
            },
        })
    }

    return (
        <MainLayout>
            <div className="max-w-5xl mx-auto px-6 py-12">
                {/* Back */}
                <button
                    onClick={() => router.visit('/products')}
                    className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors mb-8"
                >
                    <ArrowLeft size={16} /> Volver al catálogo
                </button>

                <div className="grid md:grid-cols-2 gap-12">
                    {/* Image */}
                    <div className="aspect-square bg-gradient-to-br from-purple-900/30 to-gray-900 rounded-2xl flex items-center justify-center text-8xl border border-white/10">
                        {categoryIcons[product.category]}
                    </div>

                    {/* Info */}
                    <div className="flex flex-col">
                        <div className="flex items-center gap-2 mb-2">
                            <span className="text-xs bg-purple-500/15 text-purple-400 px-3 py-1 rounded-full font-medium">
                                {categoryLabels[product.category]}
                            </span>
                            {product.featured && (
                                <span className="text-xs bg-yellow-500/15 text-yellow-400 px-3 py-1 rounded-full font-medium flex items-center gap-1">
                                    <Star size={11} fill="currentColor" /> Destacado
                                </span>
                            )}
                        </div>

                        <h1 className="text-3xl font-bold text-white mb-4">{product.name}</h1>
                        <p className="text-gray-400 leading-relaxed mb-8">{product.description}</p>

                        <div className="text-4xl font-bold text-purple-400 mb-6">{product.price}€</div>

                        {/* Stock */}
                        <div className="flex items-center gap-2 mb-8">
                            <Package size={16} className={product.stock > 0 ? 'text-emerald-400' : 'text-red-400'} />
                            <span className={`text-sm ${product.stock > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                                {product.stock > 0 ? `${product.stock} unidades disponibles` : 'Agotado'}
                            </span>
                        </div>

                        {product.stock > 0 && (
                            <div className="flex items-center gap-4">
                                {/* Quantity */}
                                <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-3 py-2">
                                    <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="text-gray-400 hover:text-white w-6 text-center">−</button>
                                    <span className="text-white font-medium w-6 text-center">{quantity}</span>
                                    <button onClick={() => setQuantity(q => Math.min(product.stock, q + 1))} className="text-gray-400 hover:text-white w-6 text-center">+</button>
                                </div>

                                {/* Add to cart */}
                                <button
                                    onClick={addToCart}
                                    className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-semibold transition-all ${
                                        added
                                            ? 'bg-emerald-600 text-white'
                                            : 'bg-purple-600 hover:bg-purple-700 text-white'
                                    }`}
                                >
                                    <ShoppingCart size={18} />
                                    {added ? '¡Añadido!' : 'Añadir al carrito'}
                                </button>
                            </div>
                        )}

                        <p className="text-xs text-gray-600 mt-6 italic">
                            * Este es un proyecto de portfolio. No se realizan compras reales.
                        </p>
                    </div>
                </div>
            </div>
        </MainLayout>
    )
}
