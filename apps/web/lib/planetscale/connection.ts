import { connect } from "@tidbcloud/serverless";
const client = connect({ url: process.env.PLANETSCALE_DATABASE_URL || process.env.DATABASE_URL });
export const conn = { execute: async (query: string, params?: any[]) => { const result: any = await client.execute(query, params, { fullResult: true }); return { ...result, rows: result.rows ?? result }; } };
