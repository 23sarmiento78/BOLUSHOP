export interface Category {
    id: string;
    name: string;
    slug: string;
    description?: string;
    image?: string;
    seoTitle?: string;
    seoDescription?: string;
    seoContent?: string;
}

export interface Collection {
    id: string;
    name: string;
    slug: string;
    description: string;
    image?: string;
    discountType?: 'percentage' | 'fixed' | 'none';
    discountValue?: number;
    isFeatured?: boolean;
    productIds?: string[];
    holiday?: string; // Links to lib/holidays.ts
}

export interface Product {
    id: string;
    name: string;
    slug: string;
    price: number;
    cost?: number; // Added for new pricing logic
    image: string;
    images?: string[];
    category: string;
    categoryId?: string;
    description: string;
    features: string[];
    stock: number;
    collections?: string[];
    createdAt: string;
    isActive?: boolean;
    isInternational?: boolean;
    mlAffiliateUrl?: string; // Mercado Libre referral link
    mlItemId?: string;       // Mercado Libre item ID
    isMlReferral?: boolean;  // Flag to identify ML products
    seoKeywords?: string;    // Keywords AdSense / SEO (comma-separated)
}

export interface OrderAttribution {
    source?: string;
    medium?: string;
    campaign?: string;
    term?: string;
    content?: string;
    landingPage?: string;
    referrer?: string;
}

export interface Order {
    id: string;
    date: string;
    status: 'pending' | 'paid' | 'shipped' | 'delivered' | 'cancelled';
    items: (Product & { quantity: number })[];
    total: number;
    payer: {
        email: string;
        name: string;
        dni?: string;
        address: string | any;
        phone?: string;
    };
    paymentId?: string;
    attribution?: OrderAttribution;
    trackingNumber?: string;
    trackingUrl?: string;
}

export interface Settings {
    profitMargin: number;
    shippingCost: number; // Base
    averageShippingCost?: number; // Added for bundled pricing
    isFreeShippingEnabled?: boolean; // Added for "Free Shipping Total" mode
    shippingJson: {
        caba: number;
        gba1: number;
        gba2: number;
        gba3: number;
        rest: number;
    };
    siteName: string;
    siteDescription: string;
    whatsappNumber: string;
    minPurchaseAmount?: number;
}

export interface Review {
    id: string;
    productId: string;
    userName: string;
    rating: number;
    comment: string;
    date: string;
}

export interface Newsletter {
    id?: string;
    email: string;
    createdAt: string;
}

export interface BlogPost {
    id: string;
    createdAt: string;
    title: string;
    slug: string;
    content: string;
    excerpt?: string;
    image?: string;
    category?: string;
    author?: string;
    metaTitle?: string;
    metaDescription?: string;
    productIds?: string[];
    isPublished: boolean;
}
