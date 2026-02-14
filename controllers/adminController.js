const utilities = require("../utilities");
const accountModel = require("../models/account-model");

/* ****************************************
 *  Deliver user management view (Admin only)
 * *************************************** */
async function buildUserManagementView(req, res, next) {
  let nav = await utilities.getNav();

  try {
    const users = await accountModel.getAccountList();

    res.render("admin/management", {
      title: "User Management",
      nav,
      errors: null,
      users: users || [],
      accountData: res.locals.accountData || null,
    });
  } catch (error) {
    console.error("Error fetching users:", error);
    req.flash("notice", "Error loading users.");
    res.status(500).render("admin/management", {
      title: "User Management",
      nav,
      errors: null,
      users: [],
      accountData: res.locals.accountData || null,
    });
  }
}

/* ****************************************
 *  Deliver update user type view (Admin only)
 * *************************************** */
async function buildUpdateUserType(req, res, next) {
  let nav = await utilities.getNav();

  try {
    const { accountId } = req.params;
    const user = await accountModel.getAccountById(accountId);

    if (!user) {
      req.flash("notice", "User not found.");
      return res.redirect("/admin/");
    }

    res.render("admin/update-user", {
      title: "Update Account Type",
      nav,
      errors: null,
      account_id: user.account_id,
      account_firstname: user.account_firstname,
      account_lastname: user.account_lastname,
      account_email: user.account_email,
      account_type: user.account_type,
      accountData: res.locals.accountData || null,
    });
  } catch (error) {
    console.error("Error fetching user:", error);
    req.flash("notice", "Error loading user.");
    res.status(500).redirect("/admin/");
  }
}

/* ****************************************
 *  Process update user type post
 * *************************************** */
async function updateUserType(req, res) {
  let nav = await utilities.getNav();
  const { account_id, account_type } = req.body;

  try {
    const result = await accountModel.updateAccountType(
      account_id,
      account_type,
    );

    if (!result || result.message) {
      req.flash("notice", "Sorry, the account type update failed.");
      return res.status(501).redirect("/admin/");
    }

    req.flash(
      "notice",
      `Successfully updated ${result.account_firstname} ${result.account_lastname} to ${account_type}.`,
    );
    res.status(201).redirect("/admin/");
  } catch (error) {
    console.error("Error updating account type:", error);
    req.flash("notice", "An error occurred during the update.");
    res.status(500).redirect("/admin/");
  }
}

module.exports = {
  buildUserManagementView,
  buildUpdateUserType,
  updateUserType,
};
