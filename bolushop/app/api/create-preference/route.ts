import { NextRequest, NextResponse } from 'next/server';
import { MercadoPagoConfig, Preference } from 'mercadopago';
import { createOrder, getAllProducts, getSettings } from '@/lib/db';
import { calculateShippingCost } from '@/lib/shipping';
import { v4 as uuidv4 } from 'uuid';
import { SITE_URL } from '@/lib/seo';
import { LOCATION_DATA } from '@/lib/locations';
import { sanitizeAttribution } from '@/lib/attribution';

// Configuración mínima y directa
const accessToken = process.env.MP_PRO_ACCESS_TOKEN || process.env.MP_ACCESS_TOKEN || '';
const client = new MercadoPagoConfig({ accessToken });

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const cart = body?.cart;
        const formData = body?.formData;
        const attribution = process.env.NEXT_PUBLIC_ATTRIBUTION_ENABLED === "true"
            ? sanitizeAttribution(body?.attribution)
            : null;

        if (!Array.isArray(cart) || cart.length === 0 || cart.length > 50 || !formData || typeof formData !== 'object' || Array.isArray(formData)) {
            return NextResponse.json({ error: 'Carrito o datos del comprador inválidos' }, { status: 400 });
        }

        const requiredText: Array<[string, number]> = [
            ['name', 120], ['dni', 20], ['email', 254], ['phone', 30],
            ['street', 160], ['streetNumber', 12], ['city', 100], ['province', 100], ['zipCode', 16],
        ];
        for (const [field, maxLength] of requiredText) {
            if (typeof formData[field] !== 'string' || formData[field].trim().length === 0 || formData[field].length > maxLength) {
                return NextResponse.json({ error: 'Los datos del comprador son inválidos' }, { status: 400 });
            }
        }
        if (formData.apartment !== undefined && (typeof formData.apartment !== 'string' || formData.apartment.length > 80)) {
            return NextResponse.json({ error: 'Los datos del comprador son inválidos' }, { status: 400 });
        }
        const email = formData.email.trim();
        const digits = (value: string) => value.replace(/\D/g, '');
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || digits(formData.dni).length < 7 || digits(formData.dni).length > 11 || digits(formData.phone).length < 8 || digits(formData.phone).length > 15 || !/^\d{1,8}$/.test(formData.streetNumber.trim()) || !/^[\p{L}\p{N} -]{3,10}$/u.test(formData.zipCode.trim())) {
            return NextResponse.json({ error: 'Los datos del comprador son inválidos' }, { status: 400 });
        }
        if (!cart.every((item: unknown) => item !== null && typeof item === 'object' && !Array.isArray(item))) {
            return NextResponse.json({ error: 'Carrito inválido' }, { status: 400 });
        }
        const selectedProvince = LOCATION_DATA.find((location) => location.province === formData.province);
        if (!selectedProvince || !selectedProvince.cities.some((city) => city.name === formData.city)) {
            return NextResponse.json({ error: 'La provincia o ciudad seleccionada no es válida' }, { status: 400 });
        }

        // Never trust prices, names, images or quantities received from the browser.
        // Rebuild the cart from the current database state before creating a payment.
        const products = await getAllProducts();
        const quantitiesByProduct = new Map<string, number>();
        for (const item of cart) {
            const productId = String(item.productId || item.id || '');
            const quantity = Number(item.quantity);
            if (!productId || !Number.isSafeInteger(quantity) || quantity < 1) {
                return NextResponse.json({ error: 'El carrito contiene un producto inválido' }, { status: 400 });
            }
            const combinedQuantity = (quantitiesByProduct.get(productId) || 0) + quantity;
            if (!Number.isSafeInteger(combinedQuantity)) {
                return NextResponse.json({ error: 'La cantidad solicitada no es válida' }, { status: 400 });
            }
            quantitiesByProduct.set(productId, combinedQuantity);
        }

        const validatedCart: any[] = [];
        for (const [productId, quantity] of quantitiesByProduct) {
            const product = products.find((candidate) => String(candidate.id) === productId);
            if (!product || product.isActive === false) {
                return NextResponse.json({ error: 'El carrito contiene un producto inválido' }, { status: 400 });
            }
            if (typeof product.stock === 'number' && quantity > product.stock) {
                return NextResponse.json({ error: `Stock insuficiente para ${product.name}` }, { status: 400 });
            }

            validatedCart.push({
                id: String(product.id),
                productId: String(product.id),
                name: product.name,
                price: Number(product.price),
                quantity,
                image: product.image,
            });
        }

        const orderId = uuidv4();
        const settings = await getSettings();

        // VALIDAR COMPRA MÍNIMA con precios vigentes del servidor
        const cartTotal = validatedCart.reduce((acc: number, item: any) => acc + (item.price * item.quantity), 0);
        const minAmount = settings.minPurchaseAmount || 0;
        if (cartTotal < minAmount) {
            return NextResponse.json({
                error: `La compra mínima es de $${minAmount.toLocaleString('es-AR')}. Tu pedido es de $${cartTotal.toLocaleString('es-AR')}.`
            }, { status: 400 });
        }

        const serverShippingCost = calculateShippingCost({
            locality: formData.city,
            province: formData.province,
            postalCode: formData.zipCode
        }, settings);

        console.log(`🚚 Envío Recalculado: $${serverShippingCost} (Free Shipping: ${settings.isFreeShippingEnabled})`);

        // 1. Detección de URL Base (Simpificada para Localhost)
        // Never derive payment callbacks or absolute asset URLs from the request Host header.
        let baseUrl: string;
        try {
            const configured = new URL(SITE_URL);
            if (configured.protocol !== 'https:' && configured.hostname !== 'localhost') throw new Error('Untrusted site URL');
            if (process.env.VERCEL_ENV === 'preview' && (!process.env.NEXT_PUBLIC_SITE_URL || configured.hostname === 'bolushop.com' || configured.hostname.endsWith('.bolushop.com'))) {
                throw new Error('Preview requires an explicit non-production site URL');
            }
            baseUrl = configured.origin;
        } catch {
            return NextResponse.json({ error: 'La URL segura del sitio no está configurada' }, { status: 500 });
        }

        console.log('--- REWRITE: Creación de Preferencia ---');
        console.log('Order ID:', orderId);

        // 2. Mapeo de Items
        const items = validatedCart.map((item: any) => ({
            id: item.productId || item.id,
            title: item.name,
            unit_price: Number(item.price),
            quantity: Number(item.quantity),
            currency_id: 'ARS',
            picture_url: item.image?.startsWith('http') ? item.image : `${baseUrl}${item.image}`
        }));

        // NOTA: Eliminamos la inserción en 'items' para evitar el cobro doble, 
        // ya que ahora usamos el campo oficial 'shipments.cost' de Mercado Pago.

        // 3. Payload de la Preferencia (Estructura Estricta SDK v2)
        const preferenceBody: any = {
            items,
            payer: {
                name: formData.name.trim().split(/\s+/)[0] || 'Cliente',
                surname: formData.name.trim().split(/\s+/).slice(1).join(' ') || 'BoluShop',
                email,
                phone: {
                    number: digits(formData.phone)
                },
                identification: {
                    type: "DNI",
                    number: digits(formData.dni)
                },
                address: {
                    street_name: formData.street || 'Calle',
                    street_number: Number(formData.streetNumber.trim()) || 0,
                    zip_code: formData.zipCode || '1000'
                }
            },
            back_urls: {
                success: `${baseUrl}/exito`,
                failure: `${baseUrl}/rechazado`,
                pending: `${baseUrl}/exito`
            },
            auto_return: 'approved',
            external_reference: orderId,
            metadata: {
                order_id: orderId
            },
            ...(serverShippingCost > 0 ? {
                shipments: {
                    cost: serverShippingCost,
                    mode: "not_specified",
                }
            } : {}),
            // NOTA: notification_url NO puede ser localhost para que MP lo acepte
            notification_url: new URL(baseUrl).hostname === 'localhost' ? undefined : `${baseUrl}/api/webhook/mercadopago`,
            binary_mode: true // Mejora la experiencia en Checkout Pro
        };

        // The preference payload contains payer PII; never write it to logs.

        const preference = new Preference(client);
        const response = await preference.create({ body: preferenceBody });

        console.log('✅ Preferencia Creada:', response.id);

        // 4. Guardar Orden (Simplificado para evitar errores de tipos)
        const orderData = {
            id: orderId,
            date: new Date().toISOString(),
            status: 'pending',
            items: validatedCart,
            total: items.reduce((acc: number, item: any) => acc + (item.unit_price * item.quantity), 0) + serverShippingCost,
            payer: {
                name: formData.name,
                dni: formData.dni,
                email,
                address: `${formData.street} ${formData.streetNumber}${formData.apartment ? ', ' + formData.apartment : ''}, ${formData.city}, ${formData.province}`,
                phone: formData.phone
            },
            ...(attribution ? { attribution } : {})
        };

        try {
            await createOrder(orderData as any);
            console.log('✅ Orden guardada en DB');

            // DISABLED: Resend solo para email marketing, no para notificaciones de pedidos
            // const { sendOrderConfirmationEmail } = await import('@/lib/email');
            // await sendOrderConfirmationEmail(orderData as any, response.init_point!);

        } catch {
            console.error('Order persistence failed after preference creation');
            return NextResponse.json({ error: 'No se pudo guardar el pedido' }, { status: 500 });
        }

        return NextResponse.json({
            id: response.id,
            init_point: response.init_point
        });

    } catch (error: any) {
        console.error('Create preference or order persistence failed');

        return NextResponse.json({
            error: 'Error al procesar el pago'
        }, { status: 500 });
    }
}
