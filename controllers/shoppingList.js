const {
    createDtoIn,
    listDtoIn,
    getDtoIn,
    updateDtoIn,
    deleteDtoIn,
    archiveDtoIn,
    addMemberDtoIn,
    removeMemberDtoIn
} = require("../validation/shoppingListDto");

const mockDb = require("../data/mockDb.json");

// --- Simple validator ---
function validate(dtoIn, rule) {
    const errors = [];

    for (const field of rule.required) {
        if (dtoIn[field] === undefined) {
            errors.push(`Missing: ${field}`);
        }
    }

    return {
        isValid: errors.length === 0,
        errors
    };
}


function checkAuth(req) {
    return {
        userId: "u1",
        profile: "user"
    };
}


exports.create = (req, res) => {
    const auth = checkAuth(req);
    const validation = validate(req.body, createDtoIn);

    res.json({
        dtoIn: req.body,
        errorMap: validation.errors,
        authorizedAs: auth.profile
    });
};

exports.list = (req, res) => {
    res.json({
        dtoIn: req.query,
        errorMap: [],
        data: mockDb.shoppingLists
    });
};

exports.get = (req, res) => {
    const validation = validate(req.query, getDtoIn);

    res.json({
        dtoIn: req.query,
        errorMap: validation.errors
    });
};

exports.update = (req, res) => {
    const validation = validate(req.body, updateDtoIn);

    res.json({
        dtoIn: req.body,
        errorMap: validation.errors
    });
};

exports.delete = (req, res) => {
    const validation = validate(req.body, deleteDtoIn);

    res.json({
        dtoIn: req.body,
        errorMap: validation.errors
    });
};

exports.archive = (req, res) => {
    const validation = validate(req.body, archiveDtoIn);

    res.json({
        dtoIn: req.body,
        errorMap: validation.errors
    });
};

exports.addMember = (req, res) => {
    const validation = validate(req.body, addMemberDtoIn);

    res.json({
        dtoIn: req.body,
        errorMap: validation.errors
    });
};

exports.removeMember = (req, res) => {
    const validation = validate(req.body, removeMemberDtoIn);

    res.json({
        dtoIn: req.body,
        errorMap: validation.errors
    });
};
