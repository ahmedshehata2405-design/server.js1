const express = require("express");
const dotenv = require("dotenv");
const morgan = require("morgan");
const mongoose = require("mongoose");

// تحميل المتغيرات من ملف .env
dotenv.config({ path: `config.env` });

const app = express();

// إذا كنا في وضع التطوير، استخدم morgan لتسجيل الطلبات
if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
  console.log(`mode: ${process.env.NODE_ENV}`);
}

// الاتصال بقاعدة البيانات
mongoose
  .connect(process.env.DB_URI)
  .then((conn) => {
    console.log(`Database connected: ${conn.connection.host}`);
  })
  .catch((err) => {
    console.error(`Database Error: ${err}`);
    process.exit(1); // إنهاء البرنامج في حالة الخطأ
  });

// تعريف المسارات
app.get("/", (req, res) => {
  res.send("hello said");
});

// بدء تشغيل السيرفر
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`app running on port ${PORT}`);
});
