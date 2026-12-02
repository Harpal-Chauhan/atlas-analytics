
import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { withTenant } from "@/lib/tenant-db";
import { createRequestLogger } from "@/lib/request-logger";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const cursorSchema = z.object({
    sinceAt: z.string().datetime({ offset: true }).optional(),
    sinceId: z.string().regex(/^\d+$/).optional(),
}).refine(
    (value) =>
        (value.sinceAt === undefined) === (value.sinceId === undefined),
    { message: "Both cursor fields must be provided together." },
);

export const GET = async (request: Request) => {
    const { requestId, log } = createRequestLogger(request);

    try {
        const session = await auth();
        const userId = session?.user?.id;
        const tenantId = session?.user?.activeTenantId;

        if (!userId || !tenantId) {
            return NextResponse.json(
                { message: "Unauthorized" },
                { status: 401 },
            );
        }

        const url = new URL(request.url);

        const parsedCursor = cursorSchema.safeParse({
            sinceAt: url.searchParams.get("sinceAt") ?? undefined,
            sinceId: url.searchParams.get("sinceId") ?? undefined,
        });

        if (!parsedCursor.success) {
            return NextResponse.json(
                { message: "Invalid event cursor." },
                { status: 400 },
            );
        }

        const hasCursor = parsedCursor.data.sinceAt !== undefined;

        const cursorAt = hasCursor
            ? new Date(parsedCursor.data.sinceAt!)
            : new Date(0);

        const cursorId = hasCursor
            ? BigInt(parsedCursor.data.sinceId!)
            : BigInt(0);

        const events = await withTenant(userId, tenantId, async (tx) => {
            if (!hasCursor) {
                const latestEvents = await tx.event.findMany({
                    where: { tenantId },
                    orderBy: [
                        { receivedAt: "desc" },
                        { id: "desc" },
                    ],
                    take: 50,
                    select: {
                        id: true,
                        eventName: true,
                        receivedAt: true,
                    },
                });

                return latestEvents.reverse();
            }

            return tx.event.findMany({
                where: {
                    tenantId,
                    OR: [
                        { receivedAt: { gt: cursorAt } },
                        {
                            receivedAt: cursorAt,
                            id: { gt: cursorId },
                        },
                    ],
                },
                orderBy: [
                    { receivedAt: "asc" },
                    { id: "asc" },
                ],
                take: 500,
                select: {
                    id: true,
                    eventName: true,
                    receivedAt: true,
                },
            });
        });

        const lastEvent = events.at(-1);

        return NextResponse.json(
            {
                events: events.map((event) => ({
                    id: event.id.toString(),
                    eventName: event.eventName,
                    receivedAt: event.receivedAt.toISOString(),
                })),
                cursorAt: lastEvent?.receivedAt.toISOString()
                    ?? cursorAt.toISOString(),
                cursorId: lastEvent?.id.toString()
                    ?? cursorId.toString(),
            },
            {
                headers: {
                    "Cache-Control": "no-store, no-cache, must-revalidate",
                    "X-Request-Id": requestId,
                },
            },
        );
    } catch (error) {
        log("error", "live_analytics_poll_failed", {
            error: error instanceof Error ? error.message : String(error),
        });

        return NextResponse.json(
            { message: "Live analytics is temporarily unavailable." },
            {
                status: 500,
                headers: {
                    "Cache-Control": "no-store",
                    "X-Request-Id": requestId,
                },
            },
        );
    }
};
