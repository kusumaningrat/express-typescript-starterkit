import { NotFoundError } from "../../common/error";
import { CreateDepartment, UpdateDepartment } from "./interface";
import departmentRepository from "./repository";
import slugify from "slugify";

async function getAll() {
  const departments = await departmentRepository.getAll();
  return departments;
}

async function getOne(id: number) {
  const department = await departmentRepository.getOneById(id);
  if (!department) {
    throw new NotFoundError("Department is not found");
  }
  return department;
}

async function create(data: CreateDepartment) {
  const slug: string = slugify(data.name, { lower: true });
  return await departmentRepository.create({
    name: data.name,
    description: data.description,
    slug,
  });
}

async function update(id: number, data: UpdateDepartment) {
  const findDepartmentId = await departmentRepository.getOneById(id);
  if (!findDepartmentId) {
    throw new NotFoundError("Department is not found");
  }

  /*
  Take all existing field from data and if data.name exists, add or override slug field
  based on updated field data.name
  */
  const updatedData = {
    ...data,
    ...(data.name && {
      slug: slugify(data.name, { lower: true }),
    }),
  };

  return await departmentRepository.update(id, updatedData);
}

async function destroy(id: number) {
  const department = await departmentRepository.getOneById(id);
  if (!department) {
    throw new NotFoundError("Department is not found");
  }

  return await departmentRepository.destroy(id);
}

export default {
  getAll,
  getOne,
  create,
  update,
  destroy,
};
