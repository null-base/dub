import { connect } from "@tidbcloud/serverless";
import { PrismaTiDBCloud } from "@tidbcloud/prisma-adapter";
import { PrismaClient } from "@prisma/client";
const client = connect({ url: process.env.PLANETSCALE_DATABASE_URL || process.env.DATABASE_URL });
const adapter = new PrismaTiDBCloud({ url: process.env.PLANETSCALE_DATABASE_URL || process.env.DATABASE_URL });
export const prismaEdge = new PrismaClient({ adapter });
