import { Link } from '@inertiajs/react'
import { ShoppingCart, Search, Zap } from 'lucide-react'

export default function MainLayout({ children }) {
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
                    <div className="flex-1 max-w-xl hidden md:flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-4 py-2">
                        <Search size={16} className="text-gray-400 shrink-0" />
                        <input
                            type="text"
                            placeholder="Buscar productos..."
                            className="bg-transparent text-sm text-white placeholder:text-gray-500 outline-none w-full"
                        />
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-4">
                        <Link href="/cart" className="relative p-2 rounded-lg hover:bg-white/5 transition-colors">
                            <ShoppingCart size={20} className="text-gray-300" />
                        </Link>
                        <Link href="/login" className="text-sm text-gray-300 hover:text-white transition-colors">
                            Iniciar sesión
                        </Link>
                        <Link href="/register" className="text-sm bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg transition-colors font-medium">
                            Registro
                        </Link>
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
