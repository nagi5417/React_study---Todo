import { prisma } from "../../../lib/prisma";
import { NextResponse } from "next/server";

export async function DELETE(
    { params }: { params : { id: string } }
) {
    try {
    const { id } = await params;
    const deletedTodo = await prisma.todo.delete({
        where: { id: id },
    })

    return NextResponse.json(deletedTodo, { status: 200 });
    } catch (err) {
        return NextResponse.json({ message: "エラーが発生しました。" }, { status: 404 });
    }
}

export async function PATCH(
    request: Request,
    { params }: {params: {id: string}}
) {
    try {
    const { id } = await params;
    const body = await request.json();

    const updatedTodo = await prisma.todo.update({
        where: { id: id },
        data: body,
    })

    return NextResponse.json(updatedTodo, {status: 200});
    } catch (err) {
        return NextResponse.json({ message: "エラーが発生しました。" }, { status: 404 });
    }
}