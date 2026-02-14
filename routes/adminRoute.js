const express = require("express");
const router = new express.Router();

const adminController = require("../controllers/adminController");
const utilities = require("../utilities");
const adminValidate = require("../utilities/admin-validation");

/* ****************************************
 *  User Management route (Admin only)
 * *************************************** */
router.get(
  "/",
  utilities.checkJWTToken,
  utilities.checkAdmin,
  utilities.handleErrors(adminController.buildUserManagementView),
);

/* ****************************************
 *  Update user type GET route
 * *************************************** */
router.get(
  "/update/:accountId",
  utilities.checkJWTToken,
  utilities.checkAdmin,
  utilities.handleErrors(adminController.buildUpdateUserType),
);

/* ****************************************
 *  Update user type POST route
 * *************************************** */
router.post(
  "/update-user-type",
  utilities.checkJWTToken,
  utilities.checkAdmin,
  adminValidate.updateAccountTypeRules(),
  adminValidate.checkUpdateAccountTypeData,
  utilities.handleErrors(adminController.updateUserType),
);

module.exports = router;
