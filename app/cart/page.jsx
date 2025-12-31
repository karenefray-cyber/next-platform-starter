'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '../../context/CartContext';

export default function CartPage() {
    const { cart, removeFromCart, getSubtotal, clearCart } = useCart();
    const subtotal = getSubtotal();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleStripeCheckout = async () => {
        if (cart.length === 0) {
            return;
        }

        setIsLoading(true);
        setError(null);

        try {
            // Call the serverless function to create a Stripe Checkout Session
            // This will include ALL cart items as line items
            const response = await fetch('/api/create-checkout', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    items: cart.map(item => ({
                        id: item.id,
                        title: item.title,
                        priceValue: item.priceValue,
                        quantity: item.quantity || 1,
                    })),
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to create checkout session');
            }

            // Redirect to Stripe Checkout
            if (data.url) {
                window.location.href = data.url;
            } else {
                throw new Error('No checkout URL received');
            }
        } catch (err) {
            console.error('Checkout error:', err);
            setError(err.message || 'Something went wrong. Please try again.');
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col gap-12 sm:gap-16">
            {/* Header */}
            <section className="text-center">
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl text-white mb-4">
                    Your Cart
                </h1>
                <p className="text-white/80">
                    {cart.length === 0 ? 'Your cart is empty' : `${cart.length} item${cart.length > 1 ? 's' : ''} in your cart`}
                </p>
            </section>

            {cart.length === 0 ? (
                <section className="text-center">
                    <div className="rounded-lg bg-gradient-to-br from-blue-800/40 to-blue-900/60 p-12">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-16 h-16 text-white/50 mx-auto mb-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                        </svg>
                        <p className="text-white/70 text-lg mb-8">
                            You haven&apos;t added any templates to your cart yet.
                        </p>
                        <Link href="/resume-templates" className="btn">
                            Browse Templates
                        </Link>
                    </div>
                </section>
            ) : (
                <>
                    {/* Cart Items */}
                    <section className="space-y-4">
                        {cart.map((item) => (
                            <div
                                key={item.id}
                                className="rounded-lg bg-gradient-to-br from-blue-800/40 to-blue-900/60 p-6 flex flex-col sm:flex-row items-center justify-between gap-4"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-primary">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                                        <p className="text-white/70">Digital Download</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-6">
                                    <span className="text-xl font-bold text-primary">{item.price}</span>
                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="text-white/60 hover:text-red-400 transition-colors"
                                        aria-label="Remove item"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </section>

                    {/* Summary */}
                    <section className="rounded-lg bg-gradient-to-br from-secondary/30 to-blue-800/50 p-8">
                        <div className="max-w-md mx-auto">
                            <div className="flex justify-between items-center mb-6 pb-6 border-b border-white/20">
                                <span className="text-xl text-white">Subtotal</span>
                                <span className="text-2xl font-bold text-primary">${subtotal}</span>
                            </div>
                            {error && (
                                <div className="mb-4 p-4 rounded-lg bg-red-500/20 border border-red-500/50 text-red-200 text-sm">
                                    {error}
                                </div>
                            )}
                            <button
                                onClick={handleStripeCheckout}
                                disabled={isLoading}
                                className={`btn w-full text-lg py-4 mb-4 block text-center ${isLoading ? 'opacity-60 cursor-not-allowed' : ''}`}
                            >
                                {isLoading ? 'Processing...' : 'Proceed to Checkout'}
                            </button>
                            <button
                                onClick={clearCart}
                                className="w-full text-white/60 hover:text-white transition-colors py-2"
                            >
                                Clear Cart
                            </button>
                        </div>
                    </section>
                </>
            )}

            {/* Back Link */}
            <section className="text-center">
                <Link href="/resume-templates" className="text-primary hover:text-primary/80 transition-colors">
                    &larr; Continue Shopping
                </Link>
            </section>
        </div>
    );
}
