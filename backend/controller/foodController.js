import express from "express";
import foodModel from "../models/foodModel.js";
import fs from 'fs';

//add food item
const addFood = async (req, res) => {
    let image_filename = `${req.file.filename}`;
    const food = new foodModel({
        name: req.body.name,
        description: req.body.description,
        price: req.body.price,
        category: req.body.category,
        image: image_filename
    });
    try {
        await food.save();
        res.json({ success: true, message: "Food item added successfully", food });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error adding food item" });
    }
}

//list all food items
const listFood = async (req, res) => {
    try {
        const foods = await foodModel.find({});
        res.json({ success: true, foods });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error fetching food items" });
    }
}

//remove food item
const removeFood = async (req, res) => {
    try {
        const food = await foodModel.findById(req.body._id);
        fs.unlinkSync(`./uploads/${food.image}`,()=>{});
        await foodModel.deleteOne({ _id: req.body._id });
        res.json({ success: true, message: "Food item removed successfully" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error removing food item" });
    }
}
export { addFood, listFood, removeFood };