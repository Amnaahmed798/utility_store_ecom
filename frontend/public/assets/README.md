# Assets Folder Structure

This folder contains all the images for your grocery + general store e-commerce app.

## Folder Organization

### `/hero-slider`
Place your 4 hero slider banner images here (16:9 ratio recommended):
- `slide-1.jpg` / `slide-1.png` - Big Grocery Sale (green theme)
- `slide-2.jpg` / `slide-2.png` - Self Care Week (teal theme)
- `slide-3.jpg` / `slide-3.png` - Home Care Deals (blue theme)
- `slide-4.jpg` / `slide-4.png` - Back to School (orange theme)

### `/categories`
Category card images (square/vertical ratio):
- `grocery.jpg`
- `personal-care.jpg`
- `household.jpg`
- `school.jpg`
- `sports.jpg`
- `baby.jpg`
- `electronics.jpg`
- `fashion.jpg`

### `/products`
Individual product images (product photos on white background):
- `atta-10kg.jpg`
- `cooking-oil.jpg`
- `rice.jpg`
- `daal.jpg`
- `salt.jpg`
- `tea.jpg`
- `shampoo.jpg`
- `soap.jpg`
- `detergent.jpg`
- `notebooks.jpg`
- `school-bag.jpg`
- `cricket-bat.jpg`
- etc.

### `/sidebar`
Sidebar category icons/promo images (optional):
- `grocery-promo.jpg`
- `personal-care-promo.jpg`
- `household-promo.jpg`
- etc.

### `/banners`
Right-side promotional banners:
- `fresh-vegetables.jpg`
- `dairy-eggs.jpg`
- `special-offer-1.jpg`
- `special-offer-2.jpg`
- etc.

## Image Guidelines

- **Format**: JPG or PNG (JPG recommended for photos)
- **Size**: Optimize for web (max 500KB per image)
- **Resolution**: 72 DPI
- **Hero Slider**: 1920 x 1080px (16:9)
- **Category Cards**: 400 x 400px (1:1)
- **Product Images**: 400 x 400px (1:1) on white/clean background

## How to Use

1. Add your image files to the appropriate folders
2. Reference them in your code:

```jsx
// Example in HeroSection.jsx
image: '/assets/hero-slider/slide-1.jpg'

// Example in ProductsPage.jsx
image: '/assets/products/atta-10kg.jpg'

// Example in CategoriesPage.jsx
image: '/assets/categories/grocery.jpg'
```

3. Update the existing image URLs in components to point to your local files

## Current Image Sources

The app currently uses Unsplash URLs. Replace them with your local images by:
1. Removing the `https://images.unsplash.com/...` URLs
2. Replacing with `/assets/folder/filename.jpg`
