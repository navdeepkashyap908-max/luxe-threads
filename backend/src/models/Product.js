import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema(
  {
    author: { type: String, required: true, trim: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    quote: { type: String, required: true, trim: true },
    meta: { type: String, default: 'Verified Purchase' },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

const productSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    sku: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    fullTitle: { type: String },
    mobileName: { type: String },
    category: { type: String, required: true },
    mobileCategory: { type: String },
    department: { type: String, enum: ['men', 'women', 'kids'], required: true },
    badge: { type: String },
    badgeVariant: { type: String, enum: ['primary', 'accent'], default: 'primary' },
    heroBadge: { type: String },
    rating: { type: String, default: '4.9' },
    pdpRating: { type: String },
    reviewCount: { type: Number, default: 0 },
    price: { type: String, required: true },
    originalPrice: { type: String },
    discount: { type: String },
    sizesSummary: { type: String },
    sizes: [{ label: String, unavailable: Boolean }],
    colors: [{ name: String, swatchClass: String }],
    image: { type: String, required: true },
    gallery: [{ src: String, alt: String }],
    description: { type: String, required: true },
    care: { type: String },
    tabs: [{ type: String }],
    reviews: [reviewSchema],
  },
  { timestamps: true }
);

export const Product = mongoose.model('Product', productSchema);
