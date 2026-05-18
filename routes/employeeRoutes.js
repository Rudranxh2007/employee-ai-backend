const router = require("express").Router();

const {
  addEmployee,
  getEmployees,
  searchEmployee,
  updateEmployee,
  deleteEmployee
} = require("../controllers/employeeController");


// ADD EMPLOYEE
router.post("/", addEmployee);


// GET ALL EMPLOYEES
router.get("/", getEmployees);


// SEARCH EMPLOYEE
router.get("/search", searchEmployee);


// UPDATE EMPLOYEE
router.put("/:id", updateEmployee);


// DELETE EMPLOYEE
router.delete("/:id", deleteEmployee);


module.exports = router;