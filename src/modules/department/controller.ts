import { Request, Response } from "express";
import departmentService from "./service";
import APIResponse from "../../common/api.response";
import { Department } from "../../common/constants";

async function getAll(req: Request, res: Response) {
  const result = await departmentService.getAll();
  res
    .status(200)
    .json(new APIResponse({ message: Department.LOADED, data: result }));
}

async function getOne(req: Request, res: Response) {
  const id = Number(req.params.id);
  const result = await departmentService.getOne(id);
  res
    .status(200)
    .json(new APIResponse({ message: Department.LOADED, data: result }));
}

async function create(req: Request, res: Response) {
  const result = await departmentService.create(req.body);
  res
    .status(201)
    .json(new APIResponse({ message: Department.CREATED, data: result }));
}

async function update(req: Request, res: Response) {
  const id = Number(req.params.id);
  const result = await departmentService.update(id, req.body);
  res
    .status(200)
    .json(new APIResponse({ message: Department.UPDATED, data: result }));
}

async function destroy(req: Request, res: Response) {
  const id = Number(req.params.id);
  await departmentService.destroy(id);
  res.status(200).json(new APIResponse({ message: Department.DELETED }));
}

export default {
  getAll,
  getOne,
  create,
  update,
  destroy,
};
