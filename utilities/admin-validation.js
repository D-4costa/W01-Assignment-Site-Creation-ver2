const { body, validationResult } = require("express-validator");
const validate = {};

/* **********************************
 *  Update Account Type Validation Rules
 * ********************************* */
validate.updateAccountTypeRules = () => {
  return [
    body("account_type")
      .trim()
      .isIn(["Client", "Employee", "Admin"])
      .withMessage("Please select a valid account type."),
  ];
};

/* **********************************
 *  Check Update Account Type Data
 * ********************************* */
validate.checkUpdateAccountTypeData = async (req, res, next) => {
  let errors = [];
  errors = validationResult(req);
  if (!errors.isEmpty()) {
    let nav = await require("../utilities").getNav();
    const { account_id } = req.body;
    res.render("admin/update-user", {
      title: "Update Account Type",
      nav,
      errors: errors.array(),
      account_id,
    });
    return;
  }
  next();
};

module.exports = validate;
