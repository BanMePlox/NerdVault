<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CartController extends Controller
{
    public function index()
    {
        $cart = session('cart', []);
        $items = [];
        $total = 0;

        foreach ($cart as $productId => $quantity) {
            $product = Product::find($productId);
            if ($product) {
                $items[] = [
                    'product' => $product,
                    'quantity' => $quantity,
                    'subtotal' => $product->price * $quantity,
                ];
                $total += $product->price * $quantity;
            }
        }

        return Inertia::render('Cart', [
            'items' => $items,
            'total' => round($total, 2),
        ]);
    }

    public function add(Request $request)
    {
        $request->validate(['product_id' => 'required|exists:products,id', 'quantity' => 'integer|min:1']);

        $cart = session('cart', []);
        $id = $request->product_id;
        $cart[$id] = ($cart[$id] ?? 0) + $request->quantity;
        session(['cart' => $cart]);

        return back();
    }

    public function update(Request $request, $productId)
    {
        $request->validate(['quantity' => 'required|integer|min:0']);

        $cart = session('cart', []);
        if ($request->quantity === 0) {
            unset($cart[$productId]);
        } else {
            $cart[$productId] = $request->quantity;
        }
        session(['cart' => $cart]);

        return back();
    }

    public function remove($productId)
    {
        $cart = session('cart', []);
        unset($cart[$productId]);
        session(['cart' => $cart]);

        return back();
    }

    public function clear()
    {
        session()->forget('cart');
        return back();
    }
}
