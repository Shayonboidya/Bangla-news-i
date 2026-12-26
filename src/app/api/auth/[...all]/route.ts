// import { auth } from "@/lib/auth";
// import { toNextJsHandler } from "better-auth/next-js";

// export const {GET,POST} = toNextJsHandler(auth);


import { auth } from "@/lib/auth";
import { clientPromise } from "@/lib/mongodb";
import { toNextJsHandler } from "better-auth/next-js";

const handlers = toNextJsHandler(auth);

export async function GET(request: Request) {
    await clientPromise;
    return handlers.GET(request);
}

export async function POST(request: Request) {
    await clientPromise;
    return handlers.POST(request);
}
