const express = require('express');
const router = express.Router();
const Post = require('../models/Post');

// 1. جلب جميع المنشورات (GET)
router.get('/', async (req, res) => {
    try {
        const posts = await Post.find();
        res.json(posts);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 2. إضافة منشور جديد (POST)
router.post('/add', async (req, res) => {
    console.log("البيانات المستلمة:", req.body); // هذا السطر سيطبع البيانات في Terminal الـ VS Code

    if (!req.body) {
        return res.status(400).json({ message: "لم يتم استلام بيانات في Body" });
    }

    const post = new Post({
        title: req.body.title,
        content: req.body.content,
        author: req.body.author
    });
    // ... باقي الكود

    try {
        const newPost = await post.save();
        res.status(201).json(newPost);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;