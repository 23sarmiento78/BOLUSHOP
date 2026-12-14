import fs from 'fs';
import path from 'path';
import { supabase } from './supabase';
import { supabaseServer } from './supabase-server';
import { supabaseReviews } from './supabase-reviews';

// Define paths
const DATA_DIR = path.join(process.cwd(), 'data');
const PRODUCTS_FILE = path.join(DATA_DIR, 'products.json');
const ORDERS_FILE = path.join(DATA_DIR, 'orders.json');
const SETTINGS_FILE = path.join(DATA_DIR, 'settings.json');
const COLLECTIONS_FILE = path.join(DATA_DIR, 'collections.json');
const CATEGORIES_FILE = path.join(DATA_DIR, 'categories.json');
const REVIEWS_FILE = path.join(DATA_DIR, 'reviews.json');
const NEWSLETTER_FILE = path.join(DATA_DIR, 'newsletter.json');

import { Category, Collection, Product, Order, Settings, Review, Newsletter, BlogPost } from './types';
import { sanitizeAttribution } from './attribution';

const DEFAULT_SETTINGS: Settings = {
    profitMargin: 1.0, // Changed from 1.35 to 1.0 (no automatic increase)
    shippingCost: 0,
    averageShippingCost: 6000,
    isFreeShippingEnabled: true,
    shippingJson: {
        caba: 3000,
        gba1: 5000,
        gba2: 5500,
        gba3: 8500,
        rest: 9000
    },
    siteName: "BoluShop",
    siteDescription: "Tu Marketplace Premium en Argentina. Calidad, confianza y envíos rápidos a todo el país.",
    whatsappNumber: "3541237972",
    minPurchaseAmount: 35000
};

// Ensure data dir exists
if (!fs.existsSync(DATA_DIR)) {
    try {
        fs.mkdirSync(DATA_DIR, { recursive: true });
    } catch (e) {
        console.warn("⚠️ Could not create data directory (expected on Vercel):", e);
    }
}

// Helpers
function readJson<T>(file: string, defaultData: T): T {
    if (!fs.existsSync(file)) {
        try {
            fs.writeFileSync(file, JSON.stringify(defaultData, null, 2));
        } catch (e) {
            console.warn(`⚠️ Could not write default data to ${file} (expected on Vercel)`);
        }
        return defaultData;
    }
    try {
        const data = fs.readFileSync(file, 'utf-8');
        return JSON.parse(data);
    } catch (e) {
        console.error(`❌ Error reading ${file}:`, e);
        return defaultData;
    }
}

export function writeJson(file: string, data: any): boolean {
    const isVercel = process.env.VERCEL === '1';
    try {
        fs.writeFileSync(file, JSON.stringify(data, null, 2));
        return true;
    } catch (e: any) {
        // Silently skip if on Vercel read-only filesystem
        if (isVercel || e.code === 'EROFS') {
            return false;
        }
        console.error(`❌ Error writing to ${file}:`, e);
        return false;
    }
}

// Settings API
export async function getSettings(): Promise<Settings> {
    const localSettings = readJson<Settings>(SETTINGS_FILE, DEFAULT_SETTINGS);
    try {
        const { data, error } = await supabase
            .from('settings')
            .select('*')
            .eq('id', 1)
            .single();

        if (data) {
            return {
                profitMargin: data.profit_margin,
                shippingCost: data.shipping_cost,
                averageShippingCost: data.average_shipping_cost || DEFAULT_SETTINGS.averageShippingCost,
                isFreeShippingEnabled: data.is_free_shipping_enabled ?? DEFAULT_SETTINGS.isFreeShippingEnabled,
                shippingJson: data.shipping_json || DEFAULT_SETTINGS.shippingJson,
                siteName: data.site_name,
                siteDescription: data.site_description,
                whatsappNumber: data.whatsapp_number,
                minPurchaseAmount: data.min_purchase_amount || DEFAULT_SETTINGS.minPurchaseAmount
            };
        }
    } catch (e) {
        console.warn("⚠️ Supabase Settings Fetch Error:", e);
    }
    return localSettings;
}

export async function saveSettings(settings: Settings): Promise<{ success: boolean, error?: string }> {
    const localSuccess = writeJson(SETTINGS_FILE, settings);
    try {
        const { error } = await supabase
            .from('settings')
            .upsert({
                id: 1,
                profit_margin: settings.profitMargin,
                shipping_cost: settings.shippingCost,
                average_shipping_cost: settings.averageShippingCost,
                is_free_shipping_enabled: settings.isFreeShippingEnabled,
                shipping_json: settings.shippingJson,
                site_name: settings.siteName,
                site_description: settings.siteDescription,
                whatsapp_number: settings.whatsappNumber,
                min_purchase_amount: settings.minPurchaseAmount,
                updated_at: new Date().toISOString()
            }, { onConflict: 'id' });

        if (error) {
            console.error("❌ Supabase Settings Sync Error:", error);
            return {
                success: localSuccess,
                error: (error as any).message || JSON.stringify(error)
            };
        }
        return { success: true };
    } catch (e: any) {
        console.error("❌ Supabase Settings Sync Error (Catch):", e);
        return {
            success: localSuccess,
            error: e.message || 'Unknown error'
        };
    }
}

function mapSupabaseProduct(p: Record<string, unknown>): Product {
    return {
        id: String(p.id),
        name: String(p.name),
        slug: String(p.slug),
        price: Number(p.price),
        cost: p.cost != null ? Number(p.cost) : undefined,
        image: String(p.image ?? ''),
        images: (p.images as string[]) || [],
        category: String(p.category ?? ''),
        categoryId: p.category_id != null ? String(p.category_id) : undefined,
        description: String(p.description ?? ''),
        features: (p.features as string[]) || [],
        stock: Number(p.stock ?? 0),
        collections: (p.collections as string[]) || [],
        createdAt: String(p.created_at ?? new Date().toISOString()),
        isActive: p.is_active !== false,
        mlAffiliateUrl: p.ml_affiliate_url != null ? String(p.ml_affiliate_url) : undefined,
        mlItemId: p.ml_item_id != null ? String(p.ml_item_id) : undefined,
        isMlReferral: Boolean(p.is_ml_referral),
        seoKeywords: p.seo_keywords != null ? String(p.seo_keywords) : undefined,
    };
}

// Products API — Supabase es la fuente de verdad en producción (Vercel no persiste data/*.json).
export async function getAllProducts(): Promise<Product[]> {
    const localProducts = readJson<Product[]>(PRODUCTS_FILE, []);
    try {
        const { data, error } = await supabase
            .from('products')
            .select('*')
            .order('created_at', { ascending: false });

        if (!error && data) {
            return data.map((p) => mapSupabaseProduct(p)).sort((a, b) =>
                new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
            );
        }

        if (error) {
            console.error("❌ Supabase Products Fetch Error:", error);
        }
    } catch (e) {
        console.error("❌ Supabase Products Fetch Error:", e);
    }
    return localProducts;
}

export async function saveProducts(products: Product[]): Promise<{ success: boolean, error?: string }> {
    const localSuccess = writeJson(PRODUCTS_FILE, products);
    // Sync to Supabase - caution: this overwrites/upserts multiple
    try {
        const toUpsert = products.map(p => ({
            id: p.id,
            name: p.name,
            slug: p.slug,
            price: p.price,
            cost: p.cost,
            image: p.image,
            images: p.images,
            category: p.category,
            category_id: p.categoryId,
            description: p.description,
            features: p.features,
            stock: p.stock,
            collections: p.collections,
            created_at: p.createdAt,
            is_active: p.isActive ?? true,
            ml_affiliate_url: p.mlAffiliateUrl,
            ml_item_id: p.mlItemId,
            is_ml_referral: p.isMlReferral,
            seo_keywords: p.seoKeywords ?? null,
        }));

        const { error } = await supabaseServer.from('products').upsert(toUpsert, { onConflict: 'id' });
        if (error) {
            console.error("❌ Supabase Products Sync Error:", error);
            return {
                success: localSuccess,
                error: (error as any).message || JSON.stringify(error)
            };
        }

        const keepIds = new Set(products.map((p) => p.id));
        const { data: existingRows, error: fetchError } = await supabaseServer
            .from('products')
            .select('id');

        if (!fetchError && existingRows?.length) {
            const orphanIds = existingRows
                .map((row) => String(row.id))
                .filter((id) => !keepIds.has(id));

            if (orphanIds.length > 0) {
                const { error: deleteError } = await supabaseServer
                    .from('products')
                    .delete()
                    .in('id', orphanIds);

                if (deleteError) {
                    console.error("❌ Supabase Products Orphan Cleanup Error:", deleteError);
                }
            }
        }

        return { success: true };
    } catch (e: any) {
        console.error("❌ Supabase Products Sync Error:", e);
        return {
            success: localSuccess,
            error: e.message || 'Unknown error'
        };
    }
}

export async function deleteProduct(id: string): Promise<{ success: boolean; error?: string }> {
    try {
        const { error } = await supabaseServer.from('products').delete().eq('id', id);
        if (error) {
            console.error("❌ Supabase Product Delete Error:", error);
            return { success: false, error: error.message };
        }

        const localProducts = readJson<Product[]>(PRODUCTS_FILE, []);
        writeJson(PRODUCTS_FILE, localProducts.filter((p) => p.id !== id));
        return { success: true };
    } catch (e: unknown) {
        const message = e instanceof Error ? e.message : 'Error desconocido';
        console.error("❌ Supabase Product Delete Error:", e);
        return { success: false, error: message };
    }
}

export async function deleteProducts(ids: string[]): Promise<{ success: boolean; error?: string }> {
    if (ids.length === 0) return { success: true };

    try {
        const { error } = await supabaseServer.from('products').delete().in('id', ids);
        if (error) {
            console.error("❌ Supabase Products Bulk Delete Error:", error);
            return { success: false, error: error.message };
        }

        const idSet = new Set(ids);
        const localProducts = readJson<Product[]>(PRODUCTS_FILE, []);
        writeJson(PRODUCTS_FILE, localProducts.filter((p) => !idSet.has(p.id)));
        return { success: true };
    } catch (e: unknown) {
        const message = e instanceof Error ? e.message : 'Error desconocido';
        console.error("❌ Supabase Products Bulk Delete Error:", e);
        return { success: false, error: message };
    }
}

export async function deleteAllProducts(): Promise<{ success: boolean; error?: string }> {
    try {
        const { error } = await supabaseServer.from('products').delete().neq('id', '');
        if (error) {
            console.error("❌ Supabase Delete All Products Error:", error);
            return { success: false, error: error.message };
        }

        writeJson(PRODUCTS_FILE, []);
        return { success: true };
    } catch (e: unknown) {
        const message = e instanceof Error ? e.message : 'Error desconocido';
        console.error("❌ Supabase Delete All Products Error:", e);
        return { success: false, error: message };
    }
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
    const products = await getAllProducts();
    return products.find(p => p.slug === slug);
}

// Orders API
export async function getAllOrders(): Promise<Order[]> {
    const localOrders = readJson<Order[]>(ORDERS_FILE, []);
    let supabaseOrders: Order[] = [];

    try {
        const { data, error } = await supabaseServer
            .from('orders')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            console.error("❌ Supabase Fetch Error (Orders):", error);
            throw error;
        }

        if (data && data.length > 0) {
            console.log(`✅ Supabase: Fetched ${data.length} orders`);
            supabaseOrders = data.map(o => ({
                id: o.external_id || o.id,
                date: o.created_at,
                status: o.status,
                items: o.items,
                total: o.total,
                payer: {
                    name: o.payer_name,
                    email: o.payer_email,
                    dni: o.payer_dni,
                    address: o.payer_address,
                    phone: o.payer_phone
                },
                paymentId: o.payment_id,
                attribution: sanitizeAttribution(o.attribution) || undefined,
                trackingNumber: o.tracking_number,
                trackingUrl: o.tracking_url
            }));
        }
    } catch (e) {
        console.error("❌ Supabase Fetch Error:", e);
    }

    // Smart Merge: Use a Map to keep unique orders, Supabase version takes precedence
    const allOrdersMap = new Map<string, Order>();
    localOrders.forEach(o => allOrdersMap.set(o.id, o));
    supabaseOrders.forEach(o => allOrdersMap.set(o.id, o));

    const totalOrders = Array.from(allOrdersMap.values()).sort((a, b) =>
        new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    return totalOrders;
}

export async function createOrder(order: Order) {
    console.log("Starting order persistence");

    // 1. Sync to Supabase - PRIORIDAD 1
    try {
        const payload: any = {
            created_at: order.date,
            status: order.status,
            total: order.total,
            payer_name: order.payer.name,
            payer_email: order.payer.email,
            payer_dni: order.payer.dni || 'N/A',
            payer_address: order.payer.address,
            payer_phone: order.payer.phone || 'N/A',
            items: order.items.map(i => ({
                id: i.id,
                name: i.name,
                price: i.price,
                quantity: i.quantity,
                image: i.image
            })), // Sanitizar items para asegurar JSON limpio
            external_id: order.id,
            tracking_number: order.trackingNumber,
            tracking_url: order.trackingUrl
        };

        if (order.paymentId) {
            payload.payment_id = order.paymentId;
        }

        // Keep unset until isolated database schema has the nullable attribution column.
        if (process.env.ORDER_ATTRIBUTION_DB_ENABLED === "true" && order.attribution) {
            const attribution = sanitizeAttribution(order.attribution);
            if (attribution) payload.attribution = attribution;
        }

        const { error } = await supabaseServer.from('orders').upsert([payload], { onConflict: 'external_id' });

        if (error) {
            // Never log order payloads or database error details: both may contain payer data.
            console.error("Supabase order insert failed");
            throw error;
        }
        console.log("Order persisted in Supabase");
    } catch {
        console.error("Supabase order persistence failed");
        throw new Error("Order persistence failed");
    }

    // 2. Auto Subtract Stock (Optimized)
    try {
        // Ejecutar en paralelo pero no bloquear el retorno si falla alguno
        Promise.all(order.items.map(item => subtractStock(item.id, item.quantity || 1)))
            .then(() => console.log("📉 Stock actualizado en Supabase"))
            .catch(err => console.error("❌ Error actualizando stock:", err));
    } catch (e) {
        console.error("❌ Stock Subtraction Error:", e);
    }

    // 3. Minimal local save (para desarrollo)
    try {
        const localOrders = readJson<Order[]>(ORDERS_FILE, []);
        localOrders.push(order);
        writeJson(ORDERS_FILE, localOrders);
        console.log("💾 Orden guardada localmente");
    } catch (e) {
        // En Vercel esto fallará siempre, es normal
        console.warn("⚠️ Local JSON save failed (Expected on Vercel)");
    }
}

/** Public tracking lookup: only accepts unguessable UUID order references, never DB row IDs or payment IDs. */
export async function getPublicOrderByToken(token: string): Promise<Order | undefined> {
    const cleanToken = token.trim();
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(cleanToken)) {
        return undefined;
    }

    const { data, error } = await supabaseServer
        .from('orders')
        .select('external_id, created_at, status, items, total, tracking_number, tracking_url')
        .eq('external_id', cleanToken)
        .maybeSingle();

    if (error || !data) return undefined;
    return {
        id: String(data.external_id),
        date: data.created_at,
        status: data.status,
        items: data.items,
        total: data.total,
        payer: { name: '', email: '', dni: '', address: '', phone: '' },
        trackingNumber: data.tracking_number,
        trackingUrl: data.tracking_url,
    };
}

export async function getOrderById(id: string): Promise<Order | undefined> {
    const cleanId = id.trim();

    try {
        const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(cleanId);

        let query = supabaseServer.from('orders').select('*');

        if (isUUID) {
            query = query.eq('external_id', cleanId);
        } else {
            if (/^\d+$/.test(cleanId)) {
                query = query.eq('id', parseInt(cleanId));
            } else {
                query = query.eq('external_id', cleanId);
            }
        }

        const { data } = await query.single();

        if (data) {
            return {
                id: data.external_id || data.id,
                date: data.created_at,
                status: data.status,
                items: data.items,
                total: data.total,
                payer: {
                    name: data.payer_name,
                    email: data.payer_email,
                    dni: data.payer_dni,
                    address: data.payer_address,
                    phone: data.payer_phone
                },
                paymentId: data.payment_id
            };
        }
    } catch (e) {
        console.warn("⚠️ Supabase Fetch ID Error:", e);
    }

    try {
        const { data: paymentData } = await supabaseServer
            .from('orders')
            .select('*')
            .eq('payment_id', cleanId)
            .single();

        if (paymentData) {
            return {
                id: paymentData.external_id || paymentData.id,
                date: paymentData.created_at,
                status: paymentData.status,
                items: paymentData.items,
                total: paymentData.total,
                payer: {
                    name: paymentData.payer_name,
                    email: paymentData.payer_email,
                    dni: paymentData.payer_dni,
                    address: paymentData.payer_address,
                    phone: paymentData.payer_phone
                },
                paymentId: paymentData.payment_id
            };
        }
    } catch (e) {
        console.warn("⚠️ Supabase Fetch payment_id Error:", e);
    }

    const orders = await getAllOrders();
    return orders.find(o => o.id === cleanId || o.paymentId === cleanId);
}

export async function updateOrder(id: string, updates: Partial<Order>) {
    const orders = await getAllOrders();
    const index = orders.findIndex(o => o.id === id);
    if (index === -1) throw new Error("Order not found");
    const updatedOrder = { ...orders[index], ...updates };

    // Sync to Supabase before reporting success or changing the local fallback.
    try {
            const cleanId = id.trim();
            const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(cleanId);

            const updatePayload: any = {
                status: updates.status
            };
            if (updates.paymentId) updatePayload.payment_id = updates.paymentId;
            if (updates.trackingNumber) updatePayload.tracking_number = updates.trackingNumber;
            if (updates.trackingUrl) updatePayload.tracking_url = updates.trackingUrl;

            let query = supabaseServer.from('orders').update(updatePayload);

            if (isUUID) {
                query = query.eq('external_id', cleanId);
            } else if (/^\d+$/.test(cleanId)) {
                query = query.eq('id', parseInt(cleanId));
            } else {
                query = query.eq('external_id', cleanId);
            }

            const { data: persisted, error: syncError } = await query.select('external_id').maybeSingle();

            if (syncError || !persisted) {
                console.error("Supabase order update failed");
                throw new Error("Order persistence failed");
            }
            orders[index] = updatedOrder;
            writeJson(ORDERS_FILE, orders.filter(o => o.id));
            return updatedOrder;
        } catch {
            console.error("Supabase order update failed");
            throw new Error("Order persistence failed");
        }
}

export async function subtractStock(productId: string, quantity: number) {
    try {
        // 1. Local update
        const localProducts = readJson<Product[]>(PRODUCTS_FILE, []);
        const index = localProducts.findIndex(p => p.id === productId);
        if (index !== -1) {
            localProducts[index].stock = Math.max(0, (localProducts[index].stock || 0) - quantity);
            writeJson(PRODUCTS_FILE, localProducts);
        }

        // 2. Supabase Atomic Update (RPC or single update)
        // If we don't have an RPC for atomic decrement, we do a quick select-update
        const { data: product, error: fetchError } = await supabase
            .from('products')
            .select('stock')
            .eq('id', productId)
            .single();

        if (fetchError || !product) {
            console.error(`❌ Product ${productId} not found in Supabase for stock update`);
            return false;
        }

        const newStock = Math.max(0, (product.stock || 0) - quantity);
        const { error: updateError } = await supabase
            .from('products')
            .update({ stock: newStock })
            .eq('id', productId);

        if (updateError) {
            console.error(`❌ Supabase Stock Update Error for ${productId}:`, updateError);
            return false;
        }

        return true;
    } catch (e) {
        console.error(`❌ Fatal Error in subtractStock for ${productId}:`, e);
        return false;
    }
}

// Collections API
export async function getAllCollections(): Promise<Collection[]> {
    const localCollections = readJson<Collection[]>(COLLECTIONS_FILE, []);
    try {
        const { data, error } = await supabase
            .from('collections')
            .select('*')
            .order('name', { ascending: true });

        if (data && data.length > 0) {
            const supabaseCollections = data.map(c => ({
                id: c.id,
                name: c.name,
                slug: c.slug,
                description: c.description,
                image: c.image,
                discountType: c.discount_type,
                discountValue: c.discount_value,
                isFeatured: c.is_featured,
                productIds: c.product_ids || [],
                holiday: c.holiday // New field
            }));

            const collectionsMap = new Map<string, Collection>();
            localCollections.forEach(c => collectionsMap.set(c.id, c));
            supabaseCollections.forEach(c => collectionsMap.set(c.id, c));
            return Array.from(collectionsMap.values());
        }
    } catch (e) {
        console.error("❌ Supabase Collections Fetch Error:", e);
    }
    return localCollections;
}

export async function getCollectionBySlug(slug: string): Promise<Collection | undefined> {
    const normalized = slug.trim().toLowerCase();
    const collections = await getAllCollections();
    return collections.find((c) => c.slug === slug || c.slug.toLowerCase() === normalized);
}

export async function saveCollections(collections: Collection[]): Promise<{ success: boolean, error?: string }> {
    const localSuccess = writeJson(COLLECTIONS_FILE, collections);
    try {
        const toUpsert = collections.map(c => ({
            id: c.id,
            name: c.name,
            slug: c.slug,
            description: c.description,
            image: c.image,
            discount_type: c.discountType || 'none',
            discount_value: c.discountValue || 0,
            is_featured: c.isFeatured || false,
            product_ids: c.productIds || [],
            holiday: c.holiday || null // New field
        }));

        const { error } = await supabase.from('collections').upsert(toUpsert, { onConflict: 'id' });
        if (error) {
            // Check if error is about missing column, if so, ignore it for now as JSON is master
            if (error.code === '42703') { // Undefined column
                console.warn("⚠️ Supabase 'holiday' column missing. Data saved locally only.");
                return { success: localSuccess };
            }
            console.error("❌ Supabase Collections Sync Error:", error);
            return {
                success: localSuccess,
                error: (error as any).message || JSON.stringify(error)
            };
        }
        return { success: true };
    } catch (e: any) {
        console.error("❌ Supabase Collections Sync Error:", e);
        return {
            success: localSuccess,
            error: e.message || 'Unknown error'
        };
    }
}

export async function deleteCollection(id: string): Promise<boolean> {
    const collections = await getAllCollections();
    const filtered = collections.filter(c => c.id !== id);
    const localSuccess = writeJson(COLLECTIONS_FILE, filtered);
    try {
        const { error } = await supabase.from('collections').delete().eq('id', id);
        if (error) {
            console.error("❌ Supabase Collection Delete Error:", error);
            return localSuccess;
        }
        return true;
    } catch (e) {
        console.error("❌ Supabase Collection Delete Error:", e);
        return localSuccess;
    }
}

// Categories API
export async function getAllCategories(): Promise<Category[]> {
    const localCategories = readJson<Category[]>(CATEGORIES_FILE, []);
    try {
        const { data, error } = await supabase
            .from('categories')
            .select('*')
            .order('name', { ascending: true });

        if (data && data.length > 0) {
            const supabaseCategories = data.map(c => ({
                id: c.id,
                name: c.name,
                slug: c.slug,
                description: c.description
            }));

            const categoriesMap = new Map<string, Category>();
            localCategories.forEach(c => categoriesMap.set(c.id, c));
            supabaseCategories.forEach(c => categoriesMap.set(c.id, c));
            return Array.from(categoriesMap.values());
        }
    } catch (e) {
        console.error("❌ Supabase Categories Fetch Error:", e);
    }
    return localCategories;
}

export async function getCategoryBySlug(slug: string): Promise<Category | undefined> {
    const categories = await getAllCategories();
    const normalized = slug.toLowerCase();
    return categories.find(
        (c) => c.slug.toLowerCase() === normalized || c.id.toLowerCase() === normalized
    );
}

export async function saveCategories(categories: Category[]): Promise<{ success: boolean, error?: string }> {
    const localSuccess = writeJson(CATEGORIES_FILE, categories);
    try {
        const toUpsert = categories.map(c => ({
            id: c.id,
            name: c.name,
            slug: c.slug,
            description: c.description
            // Nota: Se omite 'image' por ahora para coincidir con el esquema SUPABASE_SCHEMA.sql
            // Si deseas imágenes en categorías, debes agregar la columna 'image' a la tabla 'categories'
        }));

        const { error } = await supabase.from('categories').upsert(toUpsert, { onConflict: 'id' });
        if (error) {
            console.error("❌ Supabase Categories Sync Error:", error.message || error);
            return {
                success: localSuccess,
                error: (error as any).message || JSON.stringify(error)
            };
        }
        return { success: true };
    } catch (e: any) {
        console.error("❌ Supabase Categories Sync Error:", e);
        return {
            success: localSuccess,
            error: e.message || 'Unknown error'
        };
    }
}

export async function deleteCategory(id: string): Promise<boolean> {
    const categories = await getAllCategories();
    const filtered = categories.filter(c => c.id !== id);
    const localSuccess = writeJson(CATEGORIES_FILE, filtered);
    try {
        const { error } = await supabase.from('categories').delete().eq('id', id);
        if (error) {
            console.error("❌ Supabase Category Delete Error:", error);
            return localSuccess;
        }
        return true;
    } catch (e) {
        console.error("❌ Supabase Category Delete Error:", e);
        return localSuccess;
    }
}

// Reviews API
export async function getProductReviews(productId: string): Promise<Review[]> {
    const localReviews = readJson<Review[]>(REVIEWS_FILE, []);
    const productReviews = localReviews.filter(r => r.productId === productId);

    try {
        const { data, error } = await supabaseReviews
            .from('reviews')
            .select('*')
            .eq('product_id', productId)
            .order('date', { ascending: false });

        if (data && data.length > 0) {
            return data.map(r => ({
                id: r.id,
                productId: r.product_id,
                userName: r.user_name,
                rating: r.rating,
                comment: r.comment,
                date: r.date
            }));
        }
    } catch (e) {
        console.warn("⚠️ Supabase Reviews Fetch Error:", e);
    }
    return productReviews;
}

export async function addProductReview(review: Review): Promise<boolean> {
    const allReviews = readJson<Review[]>(REVIEWS_FILE, []);

    // Filter reviews for this product
    const productReviews = allReviews.filter(r => r.productId === review.productId);

    // Limit to 10: If we have 10, remove the oldest one
    if (productReviews.length >= 10) {
        const oldestIndex = allReviews.indexOf(productReviews[0]);
        if (oldestIndex !== -1) allReviews.splice(oldestIndex, 1);
    }

    allReviews.push(review);
    writeJson(REVIEWS_FILE, allReviews);

    try {
        // For Supabase, we also want to limit if possible, or just insert
        // Since it's a "free version", we'll respect the 10-limit by deleting the oldest if count > 10
        const { data: countData } = await supabaseReviews
            .from('reviews')
            .select('id', { count: 'exact' })
            .eq('product_id', review.productId);

        if (countData && countData.length >= 10) {
            const { data: oldest } = await supabaseReviews
                .from('reviews')
                .select('id')
                .eq('product_id', review.productId)
                .order('date', { ascending: true })
                .limit(1)
                .single();

            if (oldest) {
                await supabaseReviews.from('reviews').delete().eq('id', oldest.id);
            }
        }

        const { error } = await supabaseReviews.from('reviews').insert([{
            id: review.id,
            product_id: review.productId,
            user_name: review.userName,
            rating: review.rating,
            comment: review.comment,
            date: review.date
        }]);
        if (error) console.error("❌ Supabase Review Insert Error:", error);
    } catch (e) {
        console.error("❌ Supabase Review Sync Error:", e);
    }
    return true;
}
// Newsletter API
async function syncSubscriberToBrevo(email: string) {
    try {
        const { addContactToNewsletter } = await import("./brevo");
        await addContactToNewsletter(email);
    } catch (error) {
        console.error("❌ Brevo subscribe sync error:", error);
    }
}

export async function subscribeToNewsletter(email: string): Promise<boolean> {
    const emails = readJson<Newsletter[]>(NEWSLETTER_FILE, []);

    // Check if already subscribed
    if (emails.find(e => e.email === email)) {
        return false; // Email already exists
    }

    const entry = { email, createdAt: new Date().toISOString() };
    emails.push(entry);
    writeJson(NEWSLETTER_FILE, emails);

    try {
        const { error } = await supabase.from('newsletter').insert([{
            email: entry.email,
            created_at: entry.createdAt
        }]);

        // Handle unique constraint error (duplicate email)
        if (error) {
            if (error.code === '23505') { // PostgreSQL unique violation
                return false;
            }
            console.error("❌ Supabase Newsletter Error:", error);
        }
    } catch (e) {
        console.error("❌ Supabase Newsletter Sync Error:", e);
    }

    await syncSubscriberToBrevo(entry.email);
    return true;
}

export async function getNewsletterSubscribers(): Promise<Newsletter[]> {
    const localEmails = readJson<Newsletter[]>(NEWSLETTER_FILE, []);
    try {
        const { data, error } = await supabase
            .from('newsletter')
            .select('*')
            .order('created_at', { ascending: false }); // Fixed: was 'createdAt'

        if (data && data.length > 0) {
            return data.map(e => ({
                id: e.id,
                email: e.email,
                createdAt: e.created_at
            }));
        }
    } catch (e) {
        console.warn("⚠️ Supabase Newsletter Fetch Error:", e);
    }
    return localEmails;
}

export async function deleteNewsletterSubscriber(email: string): Promise<boolean> {
    const emails = readJson<Newsletter[]>(NEWSLETTER_FILE, []);
    const filtered = emails.filter(e => e.email !== email);
    writeJson(NEWSLETTER_FILE, filtered);

    try {
        await supabase.from('newsletter').delete().eq('email', email);
    } catch (e) {
        console.error("❌ Supabase Newsletter Delete Error:", e);
    }

    try {
        const { removeContactFromNewsletter } = await import("./brevo");
        await removeContactFromNewsletter(email);
    } catch (e) {
        console.error("❌ Brevo unsubscribe sync error:", e);
    }

    return true;
}

// BLOG FUNCTIONS
const POSTS_FILE = path.join(process.cwd(), 'data', 'posts.json');

export async function getAllPosts(): Promise<BlogPost[]> {
    const localPosts = readJson<BlogPost[]>(POSTS_FILE, []);
    try {
        const { data, error } = await supabase
            .from('posts')
            .select('*')
            .order('created_at', { ascending: false });

        if (data && !error) {
            return data.map(p => ({
                id: p.id,
                createdAt: p.created_at,
                title: p.title,
                slug: p.slug,
                content: p.content,
                excerpt: p.excerpt,
                image: p.image,
                category: p.category,
                author: p.author,
                metaTitle: p.meta_title,
                metaDescription: p.meta_description,
                productIds: p.product_ids || [],
                isPublished: p.is_published
            }));
        }
    } catch (e) {
        console.warn("⚠️ Supabase Posts Fetch Error:", e);
    }
    return localPosts;
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
    try {
        const { data, error } = await supabase
            .from('posts')
            .select('*')
            .eq('slug', slug)
            .single();

        if (data && !error) {
            return {
                id: data.id,
                createdAt: data.created_at,
                title: data.title,
                slug: data.slug,
                content: data.content,
                excerpt: data.excerpt,
                image: data.image,
                category: data.category,
                author: data.author,
                metaTitle: data.meta_title,
                metaDescription: data.meta_description,
                productIds: data.product_ids || [],
                isPublished: data.is_published
            };
        }
    } catch (e) {
        console.error("❌ getPostBySlug Error:", e);
    }
    return null;
}

export async function savePost(post: Partial<BlogPost>): Promise<{ success: boolean, error?: any }> {
    try {
        const payload = {
            title: post.title,
            slug: post.slug,
            content: post.content,
            excerpt: post.excerpt,
            image: post.image,
            category: post.category,
            author: post.author,
            meta_title: post.metaTitle,
            meta_description: post.metaDescription,
            product_ids: post.productIds || [],
            is_published: post.isPublished
        };

        if (post.id) {
            const { error } = await supabase.from('posts').update(payload).eq('id', post.id);
            if (error) console.error("Supabase Error Update:", error);
            return { success: !error, error };
        } else {
            const { error } = await supabase.from('posts').insert([payload]);
            if (error) console.error("Supabase Error Insert:", error);
            return { success: !error, error };
        }
    } catch (e) {
        console.error("❌ savePost Error:", e);
        return { success: false, error: e };
    }
}

export async function deletePost(id: string): Promise<boolean> {
    try {
        const { error } = await supabase.from('posts').delete().eq('id', id);
        return !error;
    } catch (e) {
        console.error("❌ deletePost Error:", e);
        return false;
    }
}

