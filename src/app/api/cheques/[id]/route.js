import { NextResponse } from "next/server";
import { prisma } from "@/libs/prisma";

/**
 * @description Obtiene un cheque específico por su ID
 */
export async function GET(request, { params }) {
  try {
    const chequeId = Number(params.id);
    if (isNaN(chequeId)) {
      return NextResponse.json({ error: "ID inválido" }, { status: 400 });
    }

    const cheque = await prisma.cheque.findUnique({
      where: { id: chequeId },
    });

    if (!cheque) {
      return NextResponse.json({ error: "Cheque no encontrado" }, { status: 404 });
    }

    return NextResponse.json(cheque);
  } catch (error) {
    console.error("📌 Error en la API al obtener el cheque:", error);
    return NextResponse.json({ error: "Error al obtener el cheque" }, { status: 500 });
  }
}

/**
 * @description Elimina un cheque por su ID
 */
export async function DELETE(request, { params }) {
  try {
    const chequeId = Number(params.id);
    if (isNaN(chequeId)) {
      return NextResponse.json({ error: "ID inválido" }, { status: 400 });
    }

    const chequeEliminado = await prisma.cheque.delete({
      where: { id: chequeId },
    });

    return NextResponse.json(chequeEliminado);
  } catch (error) {
    console.error("📌 Error en la API al eliminar el cheque:", error);
    return NextResponse.json({ error: "Error al eliminar el cheque" }, { status: 500 });
  }
}

/**
 * @description Actualiza un cheque existente por su ID
 */
export async function PUT(request, { params }) {
  try {
    const chequeId = Number(params.id);
    if (isNaN(chequeId)) {
      return NextResponse.json({ error: "ID inválido" }, { status: 400 });
    }

    const data = await request.json();

    // Validar bandeja
    if (!["entrada", "salida"].includes(data.bandeja)) {
      return NextResponse.json({ error: "Bandeja inválida" }, { status: 400 });
    }

    // Validar monto
    const montoNumerico = parseFloat(data.amount);
    if (isNaN(montoNumerico) || montoNumerico <= 0) {
      return NextResponse.json({ error: "El monto debe ser mayor a 0" }, { status: 400 });
    }

    const updatedCheque = await prisma.cheque.update({
      where: { id: chequeId },
      data: {
        holder: data.holder,
        bankName: data.bankName,
        amount: montoNumerico,
        checkNumber: data.checkNumber,
        date: new Date(data.date),
        dueDate: new Date(data.dueDate),
        bandeja: data.bandeja,
      },
    });

    return NextResponse.json(updatedCheque);
  } catch (error) {
    console.error("📌 Error en la API al actualizar el cheque:", error);
    return NextResponse.json({ error: "Error al actualizar el cheque" }, { status: 500 });
  }
}
