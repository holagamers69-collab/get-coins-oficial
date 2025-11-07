
import { CoinPackage } from './types';

export const COIN_PACKAGES: CoinPackage[] = [
  { id: 1, coins: 30, price: 0.31, formattedPrice: '$0.31' },
  { id: 2, coins: 350, price: 3.26, formattedPrice: '$3.26' },
  { id: 3, coins: 1400, price: 14.48, formattedPrice: '$14.48', isPopular: true },
  { id: 4, coins: 3500, price: 38.32, formattedPrice: '$38.32' },
  { id: 5, coins: 20000, price: 208.00, formattedPrice: '$208.00' },
];

export const PAYMENT_METHODS = [
    { id: 'card', name: 'Credit/Debit Card' },
    { id: 'applepay', name: 'Apple Pay' },
    { id: 'googlepay', name: 'Google Pay' },
    { id: 'paypal', name: 'PayPal' },
];
