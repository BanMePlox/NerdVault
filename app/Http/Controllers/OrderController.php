<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class OrderController extends Controller
{
    public function checkout()
    {
        $cart = session('cart', []);
        if (empty($cart)) return redirect('/cart');

        $items = [];
        $total = 0;

        foreach ($cart as $productId => $quantity) {
            $product = Product::find($productId);
            if ($product) {
                $items[] = ['product' => $product, 'quantity' => $quantity, 'subtotal' => $product->price * $quantity];
                $total += $product->price * $quantity;
            }
        }

        return Inertia::render('Checkout', [
            'items' => $items,
            'total' => round($total, 2),
            'user' => auth()->user() ? ['name' => auth()->user()->name, 'email' => auth()->user()->email] : null,
        ]);
    }

    public function placeOrder(Request $request)
    {
        $cart = session('cart', []);
        if (empty($cart)) return redirect('/cart');

        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email',
            'address' => 'required|string|max:255',
            'city' => 'required|string|max:100',
            'postal_code' => 'required|string|max:10',
        ]);

        $total = 0;
        $items = [];

        foreach ($cart as $productId => $quantity) {
            $product = Product::find($productId);
            if ($product) {
                $total += $product->price * $quantity;
                $items[] = ['product_id' => $productId, 'quantity' => $quantity, 'price' => $product->price];
            }
        }

        $order = Order::create([
            'user_id' => auth()->id(),
            'name' => $request->name,
            'email' => $request->email,
            'address' => $request->address,
            'city' => $request->city,
            'postal_code' => $request->postal_code,
            'total' => round($total, 2),
            'status' => 'pending',
        ]);

        foreach ($items as $item) {
            $order->items()->create($item);
        }

        session()->forget('cart');

        return redirect("/orders/{$order->id}/confirmation");
    }

    public function confirmation(Order $order)
    {
        return Inertia::render('OrderConfirmation', [
            'order' => $order->load('items.product'),
        ]);
    }

    public function myOrders()
    {
        $orders = Order::where('user_id', auth()->id())
            ->with('items.product')
            ->latest()
            ->get();

        return Inertia::render('MyOrders', ['orders' => $orders]);
    }
}
