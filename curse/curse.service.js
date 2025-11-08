const userModel = require("../users/user.model");
const responseBase = require("../utils/response-base");
const curseModel = require("./curse.model")


exports.getAllCurse = async (req, res) => {
    const curse = await curseModel.find().populate('author', '-posts')
    return res.json(responseBase.success(curse))
}
exports.getcurseById = async (req, res) => {
    const id = req.params.id
    const curse = await curseModel.findById(id)
    if (!curse) {
        return res.status(404).json(responseBase.fail("curse not found"))
    }
    res.json(curse)
}
exports.createCourse = async (req, res) => {
    try {
        const { title, description, level, duration, content, author, curriculums } = req.body;

        const newCourse = new Curse({
            title,
            description,
            level,
            duration,
            content,
            author,
            curriculums,
        });

        await userModel.findByIdAndUpdate(author, {
            $push: { courses: newCourse._id }
        });

        return res
            .status(201)
            .json(responseBase.success(newCourse, "Course created successfully"));
    } catch (error) {
        console.error("Create course error:", error);
        return res
            .status(500)
            .json(responseBase.fail("Failed to create course", error.message));
    }
};
exports.updateCurse = async (req, res) => {
    const id = req.params.id
    const { title, content } = req.body
    const updatedCurse = await curseModel.findByIdAndUpdate(id, {
        title,
        description,
        level,
        duration,
        content,
        author,
        curriculums,
    }, { new: true })
    if (!updatedCurse) {
        return res.status(404).json(responseBase.fail("curse not found"))
    }
    const updatedCurseDb = await curseModel.findById(id)
    res.json(responseBase.success(updatedCurseDb, "curse updated successfully"))
}
exports.deleteCurseById = async (req, res) => {
    const id = req.params.id
    const deletedCurse = await curseModel.findByIdAndDelete(id) 
    if (!deletedCurse) {
        return res.status(404).json(responseBase.fail("curse not found"))
    }
    res.json(responseBase.success(deletedCurse, "curse deleted successfully"))
}
