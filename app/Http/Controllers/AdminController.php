<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AdminController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Index', [
            'stats' => [
                'products' => Product::count(),
                'users' => User::where('role', 'user')->count(),
                'stock' => Product::sum('stock'),
                'outOfStock' => Product::where('stock', 0)->count(),
            ],
            'recentProducts' => Product::latest()->take(5)->get(),
        ]);
    }

    public function products()
    {
        return Inertia::render('Admin/Products', [
            'products' => Product::orderBy('category')->orderBy('name')->get(),
        ]);
    }

    public function createProduct(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'price' => 'required|numeric|min:0',
            'category' => 'required|string',
            'stock' => 'required|integer|min:0',
            'featured' => 'boolean',
        ]);

        Product::create($request->only('name', 'description', 'price', 'category', 'stock', 'featured'));
        return back()->with('success', 'Producto creado.');
    }

    public function updateProduct(Request $request, Product $product)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'price' => 'required|numeric|min:0',
            'category' => 'required|string',
            'stock' => 'required|integer|min:0',
            'featured' => 'boolean',
        ]);

        $product->update($request->only('name', 'description', 'price', 'category', 'stock', 'featured'));
        return back()->with('success', 'Producto actualizado.');
    }

    public function deleteProduct(Product $product)
    {
        $product->delete();
        return back()->with('success', 'Producto eliminado.');
    }

    public function orders()
    {
        return Inertia::render('Admin/Orders', [
            'orders' => Order::with('items.product')->latest()->get(),
        ]);
    }

    public function updateOrderStatus(Request $request, Order $order)
    {
        $request->validate(['status' => 'required|in:pending,processing,shipped,delivered']);
        $order->update(['status' => $request->status]);
        return back();
    }
}
