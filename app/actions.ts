'use server';
import { redirect } from 'next/navigation';
import supabase from './db'; // Corrected Path: It's in the same directory

// Type for our product data
type Product = {
    id: number;
    title: string;
    price: number;
    image: string;
};

// Action to add an item to the cart
export const addToCart = async (userEmail: string, product: Product) => {
    if (!userEmail) {
        return { error: 'User is not logged in.' };
    }

    const { data: existingItem, error: selectError } = await supabase
        .from('cart_items')
        .select('id, quantity')
        .eq('user_email', userEmail)
        .eq('product_id', product.id)
        .single();

    if (selectError && selectError.code !== 'PGRST116') {
        console.error('Error checking for existing cart item:', selectError);
        return { error: 'Database error.' };
    }

    if (existingItem) {
        const { error: updateError } = await supabase
            .from('cart_items')
            .update({ quantity: existingItem.quantity + 1 })
            .eq('id', existingItem.id);
        
        if (updateError) {
            console.error('Error updating quantity:', updateError);
            return { error: 'Could not update item in cart.' };
        }
    } else {
        const { error: insertError } = await supabase
            .from('cart_items')
            .insert({
                user_email: userEmail,
                product_id: product.id,
                product_title: product.title,
                price: product.price,
                image_url: product.image,
                quantity: 1,
            });

        if (insertError) {
            console.error('Error inserting new item:', insertError);
            return { error: 'Could not add item to cart.' };
        }
    }

    redirect('/cart');
};