import { Link, router, usePage } from '@inertiajs/react'
import { ShoppingCart, Search, Zap, LogOut } from 'lucide-react'

export default function MainLayout({ children }) {
    const { cartCount, auth } = usePage().props
    const user = auth?.user
    return (
        <div className="min-h-screen bg-gray-950 text-white flex flex-col">
            <nav className="bg-gray-900 border-b border-white/10 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 font-bold text-xl text-purple-400 shrink-0">
                        <Zap size={22} />
                        NerdVault
                    </Link>

                    {/* Search */}
                    <form
                        onSubmit={e => { e.preventDefault(); router.get('/products', { search: e.target.search.value || undefined }, { preserveState: false }) }}
                        className="flex-1 max-w-xl hidden md:flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-4 py-2 focus-within:border-purple-500/50 transition-colors"
                    >
                        <Search size={16} className="text-gray-400 shrink-0" />
                        <input
                            name="search"
                            type="text"
                            placeholder="Buscar productos..."
                            className="bg-transparent text-sm text-white placeholder:text-gray-500 outline-none w-full"
                        />
                    </form>

                    {/* Actions */}
                    <div className="flex items-center gap-4">
                        <Link href="/cart" className="relative p-2 rounded-lg hover:bg-white/5 transition-colors">
                            <ShoppingCart size={20} className="text-gray-300" />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 bg-purple-600 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                                    {cartCount}
                                </span>
                            )}
                        </Link>
                        {user ? (
                            <div className="flex items-center gap-3">
                                <span className="text-sm text-gray-300">{user.name}</span>
                                    <Link href="/my-orders" className="text-sm text-gray-400 hover:text-white transition-colors">Mis pedidos</Link>
                                {user.role === 'admin' && (
                                    <Link href="/admin" className="text-sm text-purple-400 hover:text-purple-300 transition-colors">Admin</Link>
                                )}
                                <button
                                    onClick={() => router.post('/logout')}
                                    className="text-gray-500 hover:text-white transition-colors"
                                >
                                    <LogOut size={18} />
                                </button>
                            </div>
                        ) : (
                            <>
                                <Link href="/login" className="text-sm text-gray-300 hover:text-white transition-colors">
                                    Iniciar sesión
                                </Link>
                                <Link href="/register" className="text-sm bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg transition-colors font-medium">
                                    Registro
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </nav>

            <main className="flex-1">
                {children}
            </main>

            <footer className="bg-gray-900 border-t border-white/10 py-8 text-center text-sm text-gray-500 space-y-1">
                <p>© 2026 NerdVault · Productos frikis para gente friki</p>
                <p>Este sitio es un proyecto de portfolio de <a href="https://pjimenezpf.com" className="text-purple-400 hover:underline">Pedro Jiménez Luján</a>. No es una tienda real — ningún producto puede comprarse.</p>
            </footer>
        </div>
    )
}
