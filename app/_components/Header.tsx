'use client';
import Link from 'next/link';
import { UserButton, SignedIn, SignedOut, SignInButton } from '@clerk/nextjs';
import { FiShoppingCart } from 'react-icons/fi';
import { useUser } from '@clerk/nextjs';
import { useEffect, useState } from 'react';
import supabase from '../db'; // Corrected Path: Go up two directories

const Header = () => {
    const { user } = useUser();
    const [cartCount, setCartCount] = useState(0);

    useEffect(() => {
        if (user) {
            const fetchCartCount = async () => {
                const { data, error } = await supabase
                    .from('cart_items')
                    .select('quantity')
                    .eq('user_email', user.primaryEmailAddress?.emailAddress);

                if (data) {
                    const totalItems = data.reduce((sum, item) => sum + item.quantity, 0);
                    setCartCount(totalItems);
                }
            };

            fetchCartCount();

            const channel = supabase
                .channel('cart_items_realtime')
                .on('postgres_changes', { event: '*', schema: 'public', table: 'cart_items', filter: `user_email=eq.${user.primaryEmailAddress?.emailAddress}` },
                    (payload) => {
                        fetchCartCount();
                    }
                )
                .subscribe();

            return () => {
                supabase.removeChannel(channel);
            };
        }
    }, [user]);

    return (
        <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
            <nav className="container mx-auto flex justify-between items-center p-4">
                <Link href="/" className="text-2xl font-bold text-gray-800 dark:text-white">
                    Shoping App
                </Link>
                <div className="flex items-center gap-6">
                    <Link href="/" className="text-gray-600 dark:text-gray-300 hover:text-blue-500 transition-colors">Home</Link>
                    <Link href="/products" className="text-gray-600 dark:text-gray-300 hover:text-blue-500 transition-colors">Products</Link>
                    <SignedIn>
                        <Link href="/cart" className="relative text-gray-600 dark:text-gray-300 hover:text-blue-500 transition-colors">
                            <FiShoppingCart className="w-6 h-6" />
                            {cartCount > 0 && (
                                <span className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                    {cartCount}
                                </span>
                            )}
                        </Link>
                        <UserButton afterSignOutUrl="/" />
                    </SignedIn>
                    <SignedOut>
                        <SignInButton mode="modal">
                            <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors font-semibold">
                                Sign In
                            </button>
                        </SignInButton>
                    </SignedOut>
                </div>
            </nav>
        </header>
    );
};

export default Header;