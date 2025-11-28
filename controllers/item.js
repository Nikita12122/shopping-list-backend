const {
    createDtoIn,
    updateDtoIn,
    listDtoIn
} = require("../validation/itemDto");

function validate(dtoIn, rule) {
    const errors = [];

    for (const field of rule.required) {
        if (dtoIn[field] === undefined) {
            errors.push(`Missing: ${field}`);
        }
    }

    return { isValid: errors.length === 0, errors };
}

exports.create = (req, res) => {
    const validation = validate(req.body, createDtoIn);

    res.json({
        dtoIn: req.body,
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

exports.list = (req, res) => {
    const validation = validate(req.query, listDtoIn);

    res.json({
        dtoIn: req.query,
        errorMap: validation.errors
    });
};
