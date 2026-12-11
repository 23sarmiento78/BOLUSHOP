"use server";
import { getPublicOrderByToken } from "@/lib/db";
import { toPublicOrder } from "@/lib/public-order";

export async function getOrderAction(id: string) {
    try {
        const order = await getPublicOrderByToken(id);
        if (!order) return { success: false, error: "Pedido no encontrado" };
        // Server Actions are remotely callable: expose only the same allowlisted fields as public tracking.
        return { success: true, order: toPublicOrder(order) };
    } catch (e) {
        return { success: false, error: "Error al buscar el pedido" };
    }
}
