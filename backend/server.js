const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config(); // تحميل إعدادات ملف .env في بداية التشغيل

// 1. استيراد المسارات (Routes)
const postsRouter = require('./routes/posts');

const app = express();

// 2. الإعدادات والوسائط (Middlewares)
app.use(cors()); // للسماح لـ React بالتواصل مع السيرفر
app.use(express.json()); // ضروري جداً لقراءة بيانات JSON القادمة من Thunder Client أو الواجهة

// 3. ربط مسارات الـ API بالخادم
// استخدمنا صيغة الجمع 'posts' لتطابق ما نطلبه في الـ Frontend
app.use('/api/posts', postsRouter);

// 4. الاتصال بقاعدة البيانات MongoDB
// نستخدم الرابط من ملف .env مع توفير رابط احتياطي (Fallback)
const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/my_mern_db';

mongoose.connect(uri)
    .then(() => console.log('تم الاتصال بـ MongoDB بنجاح! ✅'))
    .catch(err => console.error('خطأ في الاتصال بقاعدة البيانات: ❌', err));

// 5. مسار اختباري للتأكد من عمل السيرفر في المتصفح
app.get('/', (req, res) => {
    res.send('الخادم يعمل وقاعدة البيانات متصلة! 🚀');
});

// 6. تشغيل الخادم على المنفذ المحدد
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port: ${PORT}`);
    console.log(`Test GET: http://localhost:${PORT}/api/posts`);
    console.log(`Test POST: http://localhost:${PORT}/api/posts/add`);
});