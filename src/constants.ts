export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image?: string;
  tags?: string[];
}

export const MENU_DATA: MenuItem[] = [
  // Mocktails
  {
    id: 'm1',
    name: 'Billy Hills',
    description: 'Pineapple and clove reduction, zesty lime, splash of lemonade',
    price: 399,
    category: 'Mocktails',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDe-UlvUH3PC0n2nNDOt07Fy-ysJWNiFsRkNJ7xquz1ZXcnmm_EHI_RvEyX5EA7UorFQTZEDKK8Ri-Y3CSkJTlJf3evADoqbAOOkgg29ih2hCYkSkfMUx5fxDHZuIdNTZvxS-3lPpiFN0ggIIGyLASnjSn_VehWmgmpyCqjb0PHEBGgB4ein_oW_c5jf078isoVNI9VGcX78_IpQwhr3WSeoML-Bj7147NpKTms5Ox7WugA8kFIvNEYl5wtLay2keGyQR6OR6F01XM'
  },
  {
    id: 'm2',
    name: 'Nature Heart',
    description: 'Cold-pressed pomegranate, zesty lime, coconut water, fresh basil',
    price: 399,
    category: 'Mocktails',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD5Ulqr8a70wz4jVimKtqyb9jrdwSTuEYkvzRKTsQq4p-aAgF6ARDVCiokzKC4K0rCYkc6iMPLU7j84ZfRp_0ySe5i9aJ9wTp03_pTDwJQlkH0kFzkE1pRp5--vD4VeAYz9fzWkmUGboopPjXcN6bhfHaJbDcvJNrhAEmvDl0mMNrJsAtzDU-2rc3GCnUM-inFGHausWUGNDyF-RGeWEoelpaDgSYAFMmL2ZRo_t2QJyZ0KKeyUrz2WGWjWa6JsDlqZ6kcFukrmKfE'
  },
  {
    id: 'm3',
    name: 'Crimson Sunset',
    description: 'Blood orange, pomegranate molasses, and rosemary infusion',
    price: 399,
    category: 'Mocktails',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNLhwuAa4V71f-4WlsX_Cp0HUCq6h8P1oSRDjx9etNtni4E3By5dG5bT8pp5UD6MV_7ZYXi2XROTZRGK61gCkoxcYTDqL1KRWF9-3DcN7p_sDwy_cE_HIHy9S9Cr9_cdeh_9qAbQwZ2FJyfQJhr0_hqABSs9_93uYcGDS8q3KSDPZQNh_QMftXvNRKRomXnIc-o4wEVFJX5Z6E4X2LTTRwEfnj7_3uWsnFylA-TygGGDDpO6d7NffGQBIlgJGZlFg99jA3l_9qCdY'
  },
  // Tequila Based
  {
    id: 't1',
    name: 'Penthouse Yellow Toniq',
    description: 'Tequila, ripe peach, saffron water, lemon juice, tonic water',
    price: 699,
    category: 'Tequila Based',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAHYk3eJ-qZwYJGIRmP1ANR_vxXCZFb--ecBCfiQuh1czh7E9h6YZwNQSlMuno9rhT65v5X_Mwjph8koFSUvI18uaNUOPX9MwNFwFoJ8JlnGel9zK_W5keb75HDIkYhHA2euP_48QRg-1tmkEX8zTeZUNH3TJ7qNMhn69wHi-sKTNhVZciYinLcEQONHKl3YV85SrI9dcGN1b9P0UUxJzuu8--iiRdNz1bPOFRdvMTmqu4wYj39GdoLb8-VTa9Ch5yBd9yRekd0H74'
  },
  // Main Dishes
  {
    id: 'f1',
    name: 'Slow-Cooked Butter Chicken',
    description: '24-hour marinated chicken thighs in a velvet-smooth tomato and cashew nut makhani, finished with hand-churned white butter and dried fenugreek.',
    price: 545,
    category: 'Indian Mains',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBo3yd2Iu2yKbyjkeGgkplnTLCaQyGRbOBBVHmBLm_BZ_8a_Xuz0yPEe9CPPG5jqulwpnYBkadhd5OAnJ2mp6zqYy2_xjaHRezOmOhmYYEbn_3_SaqcopVREUE5m9HJYT6d-nFC0rIa-Dl8RB9W6n90yOAqOfBV_yyHiASgLXFT4dSvP3xI2qIrUxqkQWLXW38zc8AobfNoK_orLwBrm6Vb2QrEjxwGHoPdcXowG4rAW7KMFxH3CEPR0eaAWWw0_ujLWsu5ROCeryA'
  },
  {
    id: 'f2',
    name: 'Vegetable Biryani',
    description: 'Traditional veg rice dish',
    price: 445,
    category: 'Indian Mains'
  },
  {
    id: 'f3',
    name: 'Mutton Biryani',
    description: 'Non-veg rice dish',
    price: 595,
    category: 'Indian Mains'
  }
];
