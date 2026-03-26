import { Link, useForm } from '@inertiajs/react'
import { Zap } from 'lucide-react'

export default function Login() {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    })

    function submit(e) {
        e.preventDefault()
        post('/login')
    }

    return (
        <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4">
            <div className="w-full max-w-sm">
                <div className="text-center mb-8">
                    <Link href="/" className="inline-flex items-center gap-2 text-purple-400 font-bold text-2xl">
                        <Zap size={24} /> NerdVault
                    </Link>
                    <p className="text-gray-500 mt-2 text-sm">Inicia sesión en tu cuenta</p>
                </div>

                <form onSubmit={submit} className="bg-white/5 border border-white/10 rounded-2xl p-8 space-y-5">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                        <input
                            type="email"
                            value={data.email}
                            onChange={e => setData('email', e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder:text-gray-600 outline-none focus:border-purple-500 transition-colors"
                            placeholder="tu@email.com"
                        />
                        {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Contraseña</label>
                        <input
                            type="password"
                            value={data.password}
                            onChange={e => setData('password', e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder:text-gray-600 outline-none focus:border-purple-500 transition-colors"
                            placeholder="••••••••"
                        />
                        {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
                    </div>

                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50"
                    >
                        {processing ? 'Iniciando...' : 'Iniciar sesión'}
                    </button>

                    <p className="text-center text-sm text-gray-500">
                        ¿No tienes cuenta?{' '}
                        <Link href="/register" className="text-purple-400 hover:underline">Regístrate</Link>
                    </p>
                </form>
            </div>
        </div>
    )
}
