const { Router } = require("express");
const curseService = require('./curse.service');
const isAuthMiddleware = require("../middlewares/isAuth.middleware");
const validateMiddleware = require("../middlewares/validate.middleware");
const { courseSchema } = require("../validations/curse/courseValidator");

const curseRouter = Router()

curseRouter.get('/', curseService.getAllCurse)
curseRouter.get('/:id', isAuthMiddleware, curseService.getcurseById)
curseRouter.post('/', isAuthMiddleware , validateMiddleware(courseSchema), curseService.createCourse)
curseRouter.patch('/:id', isAuthMiddleware, validateMiddleware(courseSchema), curseService.updateCurse)
curseRouter.delete('/:id', isAuthMiddleware, curseService.deleteCurseById)

module.exports = curseRouter