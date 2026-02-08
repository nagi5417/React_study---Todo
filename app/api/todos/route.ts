import { prisma } from "../../lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
    const todos = await prisma.todo.findMany();
    return NextResponse.json(todos);
}

export async function POST(request: Request) {
    const body = await request.json();
    const newTodo = await prisma.todo.create({
        data: { title: body.title }
    });
    return NextResponse.json(newTodo, { status: 201 });

}