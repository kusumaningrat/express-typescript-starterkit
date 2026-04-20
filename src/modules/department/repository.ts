import { CreateDepartment, UpdateDepartment } from "./interface";
import prisma from "../../lib/prisma";

async function getAll() {
  return await prisma.department.findMany();
}

async function getOneById(id: number) {
  return await prisma.department.findFirst({ where: { id } });
}

async function create(data: CreateDepartment) {
  return await prisma.department.create({ data });
}

async function update(id: number, data: UpdateDepartment) {
  return await prisma.department.update({
    where: { id },
    data,
  });
}

async function destroy(id: number) {
  return await prisma.department.delete({
    where: { id },
  });
}

export default {
  getAll,
  getOneById,
  create,
  update,
  destroy,
};
