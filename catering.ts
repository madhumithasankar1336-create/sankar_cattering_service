export type Language = 'en' | 'ta';

export type MealPeriod = 'morning' | 'afternoon' | 'night' | 'seemantham' | 'prasadam';

export type DishArtType =
  | 'idli'
  | 'pongal'
  | 'poori'
  | 'dosa'
  | 'rava_dosa'
  | 'upma'
  | 'idiyappam'
  | 'puttu'
  | 'sambar'
  | 'coconut_chutney'
  | 'tomato_chutney'
  | 'vada'
  | 'meals_leaf'
  | 'variety_rice'
  | 'veg_biryani'
  | 'chapati'
  | 'poriyal_kootu'
  | 'appalam_pickle'
  | 'payasam'
  | 'parotta'
  | 'paneer_gobi'
  | 'sundal'
  | 'kesari';

export interface MenuItem {
  id: string;
  nameEn: string;
  nameTa: string;
  descEn: string;
  descTa: string;
  meal: MealPeriod;
  dietary: 'veg';
  art: DishArtType;
  popular?: boolean;
}

export interface ExtraSpecialItem {
  id: string;
  nameEn: string;
  nameTa: string;
  descEn: string;
  descTa: string;
  tagEn: string;
  tagTa: string;
  image: string;
  objectPosition?: string;
}

export interface GalleryPhoto {
  id: string;
  titleEn: string;
  titleTa: string;
  category: 'all' | 'meals' | 'specials' | 'events';
  categoryLabelEn: string;
  categoryLabelTa: string;
  captionEn: string;
  captionTa: string;
  image: string;
  objectPosition?: string;
}
