import { UserModel } from "../../db/models/user.model.js";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
dotenv.config();

export let register = async (req, res, next) => {
  try {
    const hashedPassword = bcrypt.hashSync(req.body.password, 10);
    req.body.password = hashedPassword;
    const addUser = await UserModel.create(req.body);
    addUser.password = undefined;
    res.status(201).json({ message: `The user ${addUser.firstName} just registered!!` });
  } catch (error) {
    next(error);
  }
};

export let login = async (req, res, next) => {
  try {
    const foundUser = await UserModel.findOne({ email: req.body.email });
    if (!foundUser) return res.status(401).json({ message: "Incorrect email or password" });

    const match = bcrypt.compareSync(req.body.password, foundUser.password);
    if (!match) return res.status(401).json({ message: "Incorrect email or password" });

    const token = jwt.sign(
      { _id: foundUser._id, role: foundUser.role },
      process.env.SECRET_TOKEN,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      message: `Welcome ${foundUser.firstName}`,
      token,
    });
  } catch (error) {
    next(error);
  }
};

export let AllUsers = async (req, res, next) => {
  try {
    const allusers = await UserModel.find().select("-password");
    res.status(200).json({ message: "All users", users: allusers });
  } catch (error) {
    next(error);
  }
};

export let deleteUser = async (req, res, next) => {
  try {
    const deleted = await UserModel.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "User not found" });
    res.status(200).json({ message: `User ${deleted.firstName} deleted` });
  } catch (error) {
    next(error);
  }
};

export let updateUser = async (req, res, next) => {
  try {
    const userId = req.params.id;
    const updateData = { ...req.body };

    if (updateData.password) {
      updateData.password = bcrypt.hashSync(updateData.password, 10);
    }

    const updated = await UserModel.findByIdAndUpdate(userId, updateData, {
      new: true,
      runValidators: true,
    });

    if (!updated) return res.status(404).json({ message: "User not found" });
    updated.password = undefined;
    res.status(200).json({ message: "User updated", user: updated });
  } catch (error) {
    next(error);
  }
};
