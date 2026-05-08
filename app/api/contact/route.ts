import { NextResponse } from 'next/server';
import mysql from 'mysql2/promise';

export async function POST(request: Request) {
  try {
    // 1. 取得前端表單傳來的 JSON 資料
    const body = await request.json();
    const { name, email, message } = body;

    // 印出除錯訊息，確認我們有收到資料
    console.log('✅ 收到前端資料:', { name, email, message });
    console.log('🔄 正在嘗試連線到 XAMPP MySQL...');

    // 2. 建立與 XAMPP MySQL 的連線 (讀取 .env.local 的設定)
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'chao_project', // 預設使用 chao_project
      port: 3306,
    });

    console.log('✅ 資料庫連線成功！');

    // 3. 準備 SQL 寫入語法 (使用 ? 防止 SQL 注入攻擊)
    const sql = `INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)`;
    const values = [name, email, message];

    // 4. 執行寫入動作
    await connection.execute(sql, values);
    
    // 5. 關閉連線，告訴前端「存檔成功」
    await connection.end();
    console.log('🎉 資料寫入成功！');
    
    return NextResponse.json({ success: true, message: 'Message saved successfully' }, { status: 200 });

  } catch (error: any) {
    // 萬一發生錯誤，印出詳細的錯誤原因，並告訴前端「失敗了」
    console.error('❌ 資料庫操作失敗！');
    console.error('錯誤代碼:', error.code);
    console.error('錯誤訊息:', error.message);
    
    return NextResponse.json({ success: false, error: 'Failed to save data' }, { status: 500 });
  }
}