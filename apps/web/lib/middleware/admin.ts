import { canAccessAdminPath } from "@/lib/auth/admin-access-guard";
import { prismaEdge } from "@/lib/prisma/edge";
import { DUB_WORKSPACE_ID } from "@dub/utils";
import { NextRequest, NextResponse } from "next/server";
import { getUserViaToken } from "./utils/get-user-via-token";
import { parse } from "./utils/parse";

export async function AdminMiddleware(req: NextRequest, basePath = "") {
  let { path } = parse(req);
  if (basePath && (path === basePath || path.startsWith(`${basePath}/`))) {
    path = path.slice(basePath.length) || "/";
  }

  const user = await getUserViaToken(req);

  if (!user && path !== "/login") {
    return NextResponse.redirect(
      new URL(
        basePath
          ? `/login?next=${basePath}${path === "/" ? "" : path}`
          : "/login",
        req.url,
      ),
    );
  } else if (user) {
    const isAdminUser = await prismaEdge.projectUsers
      .findFirst({
        where: {
          userId: user.id,
          OR: [
            {
              projectId:
                process.env.NEXT_PUBLIC_DUB_ADMIN_WORKSPACE_ID ||
                DUB_WORKSPACE_ID,
            },
            { project: { slug: "null" } },
          ],
        },
      })
      .catch((e) => {
        console.error("admin check failed", e);
        return null;
      });
    console.log("admin check", Boolean(isAdminUser));

    if (!isAdminUser) {
      return new NextResponse(null, { status: 404 }); // throw 404 page
    } else if (
      path === "/login" ||
      !canAccessAdminPath({ userId: user.id, pathname: path })
    ) {
      return NextResponse.redirect(new URL(basePath || "/", req.url));
    }
  }

  return NextResponse.rewrite(
    new URL(`/admin.dub.co${path === "/" ? "" : path}`, req.url),
  );
}
