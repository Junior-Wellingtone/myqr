import pool from '@/lib/db'
import {NextResponse} from "next/server";


export async function GET (req : Request) {


    const [rows] = await pool.query("SELECT * FROM payments");
    console.log (rows);

    return NextResponse.json({
        users: rows,
    })
}