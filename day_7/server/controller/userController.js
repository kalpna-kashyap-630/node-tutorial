import User from "../model/userModel.js";
import errorHandler from "../error/errorHandling.js";
import { createUserSchema, updateUserSchema } from "../validation/joivalidation.js";

export const create = errorHandler(async (req, res, next) => {
  const { error } = createUserSchema.validate(req.body);

  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }

  const { name, email, password, phone_number } = req.body;

  const userExist = await User.findOne({ email });
  if (userExist) {
    const err = new Error("User already exists.");
    err.statusCode = 400;
    return next(err);
  }

  const user = await User.create({ name, email, password, phone_number });
  res.status(201).json(user);
});


export const update = errorHandler(async (req, res, next) => {
  const { error } = updateUserSchema.validate(req.body);

  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }

  const { id } = req.params;

  const userExist = await User.findById(id);
  if (!userExist) {
    const err = new Error("User not found.");
    err.statusCode = 404;
    return next(err);
  }

  const updatedData = await User.findByIdAndUpdate(id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json(updatedData);
});


export const getAllUsers = errorHandler(async (req, res, next) => {
  try {

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const skip = (page - 1) * limit;

    const totalUsers = await User.countDocuments();
    const users = await User.find().skip(skip).limit(limit);

    res.status(200).json({
      page,
      limit,
      totalUsers,
      totalPages: Math.ceil(totalUsers / limit),
      users,
    });
  } catch (error) {
    next(error);
  }
});



export const getUserById = errorHandler(async (req, res, next) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id);
    if (!user) {
      const err = new Error("User not found.");
      err.statusCode = 404;
      return next(err);
    }

    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
});

export const deleteUser = errorHandler(async (req, res, next) => {
  try {
    const { id } = req.params;

    const userExist = await User.findById(id);
    if (!userExist) {
      const err = new Error("User not found.");
      err.statusCode = 404;
      return next(err);
    }

    await User.findByIdAndDelete(id);

    res.status(200).json({ message: "User deleted successfully." });
  } catch (error) {
    next(error);
  }
});
