export interface CoinPackage {
  id: number;
  coins: number;
  price: number;
  formattedPrice: string;
  isPopular?: boolean;
}

export interface VerifiedUser {
  username: string;
  avatarUrl: string;
  isSpecialMatch?: boolean;
}

export enum AppView {
  TOPUP = 'topup',
  ANALYZER = 'analyzer',
}