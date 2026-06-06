import {getCookie, setCookie} from 'cookies-next'
import { Produs } from '../types/Produs';
import { CartProdus } from '../types/CartProdus';
import { EventEmitter } from 'events';

export const addToCart = (produs: Produs) : boolean => {
    try
    {
        const cart: CartProdus[] = getCart();

        const index = cart.findIndex(p => p.IdProdus == produs.IdProdus);

        if (index != -1)
        {
            // Product already in cart, increase quantity

            // Check if we reached stock limit
            if(produs.Cantitate == cart[index].Cantitate)
                return false;

            cart[index].Cantitate++;
        }
        else
        {
            cart.push({...produs, Cantitate: 1});
        }

        setCookie('cart', JSON.stringify(cart));

        cartEventEmitter.emit(CartEvents.CART_UPDATED, cart);

        return true;
    }
    catch (err)
    {
        console.error(err);
        return false;
    }
}

export const removeFromCart = (produs: Produs, removeAll: boolean) => {
    try
    {
        const cart: CartProdus[] =  getCart();

        const index = cart.findIndex(p => p.IdProdus == produs.IdProdus);

        if(index != -1)
        {
            if (removeAll) {
                cart.splice(index, 1);
            } else {
                cart[index].Cantitate--;
                if(cart[index].Cantitate == 0)
                {
                    cart.splice(index, 1);
                }
            }
        }

        setCookie('cart', JSON.stringify(cart));    

        cartEventEmitter.emit(CartEvents.CART_UPDATED, cart);
    }
    catch (err)
    {
        console.error(err);
    }
}

export const getCartLength = (): number => {
    var cartLength = 0;

    try
    {
        const cart: CartProdus[] =  getCart();

        cartLength = cart.length;  

        cartEventEmitter.emit(CartEvents.CART_UPDATED, cart);
    }
    catch (err)
    {
        console.error(err);
    }

    return cartLength;
}

export const getCart = (): CartProdus[] => {
    var cart: CartProdus[] = [];
    try
    {
        const cartCookie = getCookie('cart');
        const cartJsonString = (cartCookie != undefined) ? cartCookie.toString() : "[]";
        cart =  JSON.parse(cartJsonString);
    }
    catch (err)
    {
        console.error(err);
    }

    return cart;
}

export const clearCart = () => {
    try
    {
        setCookie('cart', JSON.stringify([]));

        cartEventEmitter.emit(CartEvents.CART_UPDATED, []);
    }
    catch (err)
    {
        console.error(err);
    }
}

export const cartEventEmitter = new EventEmitter();

export const CartEvents = {
  CART_UPDATED: "cartUpdated",
};
