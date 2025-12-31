'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useCart } from '../../context/CartContext';

export default function CheckoutPage() {
    const { cart, getSubtotal } = useCart();
    const subtotal = getSubtotal();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        billingAddress: '',
        billingCity: '',
        billingState: '',
        billingZip: '',
        shippingAddress: '',
        shippingCity: '',
        shippingState: '',
        shippingZip: '',
        sameAsBilling: true,
    });

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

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

    if (cart.length === 0) {
        return (
            <div className="flex flex-col gap-12 sm:gap-16">
                <section className="text-center">
                    <h1 className="text-4xl font-bold tracking-tight sm:text-5xl text-white mb-4">
                        Checkout
                    </h1>
                    <p className="text-white/80 mb-8">Your cart is empty</p>
                    <Link href="/resume-templates" className="btn">
                        Browse Templates
                    </Link>
                </section>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-12 sm:gap-16">
            {/* Header */}
            <section className="text-center">
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl text-white mb-4">
                    Checkout
                </h1>
                <p className="text-white/80">Complete your purchase</p>
            </section>

            <div className="grid gap-8 lg:grid-cols-2">
                {/* Billing Information Form */}
                <div className="space-y-8">
                    {/* Contact Information */}
                    <section className="rounded-lg bg-gradient-to-br from-blue-800/40 to-blue-900/60 p-8">
                        <h2 className="text-2xl font-bold text-white mb-6">Contact Information</h2>
                        <div className="space-y-4">
                            <div>
                                <label htmlFor="name" className="block text-white/90 mb-2">
                                    Full Name *
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-3 rounded-lg bg-blue-900/50 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-primary"
                                    placeholder="Enter your full name"
                                />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-white/90 mb-2">
                                    Email Address *
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-3 rounded-lg bg-blue-900/50 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-primary"
                                    placeholder="Enter your email"
                                />
                            </div>
                            <div>
                                <label htmlFor="phone" className="block text-white/90 mb-2">
                                    Phone Number
                                </label>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 rounded-lg bg-blue-900/50 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-primary"
                                    placeholder="Enter your phone number"
                                />
                            </div>
                        </div>
                    </section>

                    {/* Billing Address */}
                    <section className="rounded-lg bg-gradient-to-br from-blue-800/40 to-blue-900/60 p-8">
                        <h2 className="text-2xl font-bold text-white mb-6">Billing Address</h2>
                        <div className="space-y-4">
                            <div>
                                <label htmlFor="billingAddress" className="block text-white/90 mb-2">
                                    Street Address *
                                </label>
                                <input
                                    type="text"
                                    id="billingAddress"
                                    name="billingAddress"
                                    value={formData.billingAddress}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-3 rounded-lg bg-blue-900/50 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-primary"
                                    placeholder="Enter your street address"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="billingCity" className="block text-white/90 mb-2">
                                        City *
                                    </label>
                                    <input
                                        type="text"
                                        id="billingCity"
                                        name="billingCity"
                                        value={formData.billingCity}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3 rounded-lg bg-blue-900/50 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-primary"
                                        placeholder="City"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="billingState" className="block text-white/90 mb-2">
                                        State *
                                    </label>
                                    <input
                                        type="text"
                                        id="billingState"
                                        name="billingState"
                                        value={formData.billingState}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3 rounded-lg bg-blue-900/50 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-primary"
                                        placeholder="State"
                                    />
                                </div>
                            </div>
                            <div className="w-1/2">
                                <label htmlFor="billingZip" className="block text-white/90 mb-2">
                                    ZIP Code *
                                </label>
                                <input
                                    type="text"
                                    id="billingZip"
                                    name="billingZip"
                                    value={formData.billingZip}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-3 rounded-lg bg-blue-900/50 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-primary"
                                    placeholder="ZIP Code"
                                />
                            </div>
                        </div>
                    </section>

                    {/* Shipping Address */}
                    <section className="rounded-lg bg-gradient-to-br from-blue-800/40 to-blue-900/60 p-8">
                        <h2 className="text-2xl font-bold text-white mb-6">Shipping Address</h2>
                        <div className="mb-4">
                            <label className="flex items-center gap-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    name="sameAsBilling"
                                    checked={formData.sameAsBilling}
                                    onChange={handleInputChange}
                                    className="w-5 h-5 rounded bg-blue-900/50 border border-white/20 text-primary focus:ring-primary"
                                />
                                <span className="text-white/90">Same as billing address</span>
                            </label>
                        </div>
                        {!formData.sameAsBilling && (
                            <div className="space-y-4">
                                <div>
                                    <label htmlFor="shippingAddress" className="block text-white/90 mb-2">
                                        Street Address *
                                    </label>
                                    <input
                                        type="text"
                                        id="shippingAddress"
                                        name="shippingAddress"
                                        value={formData.shippingAddress}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3 rounded-lg bg-blue-900/50 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-primary"
                                        placeholder="Enter your street address"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="shippingCity" className="block text-white/90 mb-2">
                                            City *
                                        </label>
                                        <input
                                            type="text"
                                            id="shippingCity"
                                            name="shippingCity"
                                            value={formData.shippingCity}
                                            onChange={handleInputChange}
                                            required
                                            className="w-full px-4 py-3 rounded-lg bg-blue-900/50 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-primary"
                                            placeholder="City"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="shippingState" className="block text-white/90 mb-2">
                                            State *
                                        </label>
                                        <input
                                            type="text"
                                            id="shippingState"
                                            name="shippingState"
                                            value={formData.shippingState}
                                            onChange={handleInputChange}
                                            required
                                            className="w-full px-4 py-3 rounded-lg bg-blue-900/50 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-primary"
                                            placeholder="State"
                                        />
                                    </div>
                                </div>
                                <div className="w-1/2">
                                    <label htmlFor="shippingZip" className="block text-white/90 mb-2">
                                        ZIP Code *
                                    </label>
                                    <input
                                        type="text"
                                        id="shippingZip"
                                        name="shippingZip"
                                        value={formData.shippingZip}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3 rounded-lg bg-blue-900/50 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-primary"
                                        placeholder="ZIP Code"
                                    />
                                </div>
                            </div>
                        )}
                    </section>
                </div>

                {/* Order Summary & Payment Options */}
                <div className="space-y-8">
                    {/* Order Summary */}
                    <section className="rounded-lg bg-gradient-to-br from-secondary/30 to-blue-800/50 p-8">
                        <h2 className="text-2xl font-bold text-white mb-6">Order Summary</h2>
                        <div className="space-y-4 mb-6">
                            {cart.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex justify-between items-center py-3 border-b border-white/10"
                                >
                                    <div>
                                        <p className="text-white font-medium">{item.title}</p>
                                        <p className="text-white/60 text-sm">Digital Download</p>
                                    </div>
                                    <span className="text-primary font-bold">{item.price}</span>
                                </div>
                            ))}
                        </div>
                        <div className="flex justify-between items-center pt-4 border-t border-white/20">
                            <span className="text-xl text-white font-semibold">Total</span>
                            <span className="text-2xl font-bold text-primary">${subtotal}</span>
                        </div>
                    </section>

                    {/* Payment Options */}
                    <section className="rounded-lg bg-gradient-to-br from-blue-800/40 to-blue-900/60 p-8">
                        <h2 className="text-2xl font-bold text-white mb-6">Complete Your Purchase</h2>
                        <div className="space-y-4">
                            {error && (
                                <div className="p-4 rounded-lg bg-red-500/20 border border-red-500/50 text-red-200 text-sm">
                                    {error}
                                </div>
                            )}
                            {/* Stripe Checkout */}
                            <button
                                onClick={handleStripeCheckout}
                                disabled={isLoading}
                                className={`w-full flex items-center justify-center gap-4 bg-[#635BFF] hover:bg-[#5851ea] text-white font-semibold py-4 px-6 rounded-lg transition-colors ${isLoading ? 'opacity-60 cursor-not-allowed' : ''}`}
                            >
                                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.591-7.305z" />
                                </svg>
                                <span>{isLoading ? 'Processing...' : 'Pay with Stripe Checkout'}</span>
                            </button>
                        </div>
                    </section>

                    {/* Secure Payment Notice */}
                    <div className="text-center text-white/60 text-sm">
                        <div className="flex items-center justify-center gap-2 mb-2">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                            </svg>
                            <span>Secure Payment</span>
                        </div>
                        <p>Your payment information is protected with industry-standard encryption.</p>
                    </div>
                </div>
            </div>

            {/* Back Link */}
            <section className="text-center">
                <Link href="/cart" className="text-primary hover:text-primary/80 transition-colors">
                    &larr; Back to Cart
                </Link>
            </section>
        </div>
    );
}
