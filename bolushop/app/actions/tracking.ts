"use server";

import { getPublicOrderByToken } from "@/lib/db";
import { PublicOrder, toPublicOrder } from "@/lib/public-order";

export async function getPublicOrderByTokenAction(orderId: string): Promise<PublicOrder | null> {
    const order = await getPublicOrderByToken(orderId);
    return order ? toPublicOrder(order) : null;
}
