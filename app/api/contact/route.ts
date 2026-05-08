import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

// 初始化 Supabase 連線
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    // 將資料寫入 Supabase 的 contact_messages 表格
    const { error } = await supabase
      .from('contact_messages')
      .insert([{ name, email, message }]);

    // 如果 Supabase 回報錯誤
    if (error) {
      console.error('Supabase 寫入錯誤細節:', error);
      throw error;
    }

    return NextResponse.json({ success: true, message: 'Message saved to Supabase' }, { status: 200 });

  } catch (error: any) {
    console.error('API 處理錯誤:', error.message);
    return NextResponse.json({ success: false, error: 'Failed to save data' }, { status: 500 });
  }
}