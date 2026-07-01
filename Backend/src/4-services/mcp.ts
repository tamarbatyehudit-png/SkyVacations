import pool from "../config/db";
import { RowDataPacket } from "mysql2";

type MCPResult = {
    answer: string;
    sql?: string;
};

type CountRow = RowDataPacket & {
    count: number;
};

type AvgRow = RowDataPacket & {
    averagePrice: number;
};

type VacationRow = RowDataPacket & {
    destination: string;
    description: string;
    start_date: string;
    end_date: string;
    price: number;
};

export async function getDatabaseAnswer(question: string): Promise<MCPResult> {
    const normalizedQuestion = question.trim().toLowerCase();

    if (
        normalizedQuestion.includes("how many active vacations") ||
        normalizedQuestion.includes("כמה חופשות פעילות")
    ) {
        const sql = `
            SELECT COUNT(*) AS count
            FROM vacations
            WHERE CURDATE() BETWEEN start_date AND end_date
        `;

        const [rows] = await pool.query<CountRow[]>(sql);

        return {
            answer: `There are ${rows[0].count} active vacations right now.`,
            sql
        };
    }

    if (
        normalizedQuestion.includes("average vacation price") ||
        normalizedQuestion.includes("average price") ||
        normalizedQuestion.includes("ממוצע מחירי")
    ) {
        const sql = `
            SELECT AVG(price) AS averagePrice
            FROM vacations
        `;

        const [rows] = await pool.query<AvgRow[]>(sql);
        const averagePrice = Number(rows[0].averagePrice || 0).toFixed(2);

        return {
            answer: `The average vacation price is ${averagePrice}.`,
            sql
        };
    }

    if (
        normalizedQuestion.includes("most expensive vacation") ||
        normalizedQuestion.includes("highest price") ||
        normalizedQuestion.includes("החופשה היקרה")
    ) {
        const sql = `
            SELECT destination, description, start_date, end_date, price
            FROM vacations
            ORDER BY price DESC
            LIMIT 1
        `;

        const [rows] = await pool.query<VacationRow[]>(sql);

        if (rows.length === 0) {
            return {
                answer: "No vacations were found.",
                sql
            };
        }

        const vacation = rows[0];

        return {
            answer: `The most expensive vacation is ${vacation.destination} and it costs ${vacation.price}.`,
            sql
        };
    }

    if (
        normalizedQuestion.includes("upcoming vacations in europe") ||
        normalizedQuestion.includes("future vacations in europe") ||
        normalizedQuestion.includes("חופשות עתידיות") ||
        normalizedQuestion.includes("אירופה")
    ) {
        return {
            answer: "This question is not fully supported yet because the database does not contain a separate Europe or country classification field."
        };
    }

    return {
        answer: "Sorry, I can currently answer only a few supported database questions."
    };
}