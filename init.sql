-- ==============================================================================
-- 宠物领养应用 - Supabase 初始化脚本 (init.sql)
-- 版本: 2.1 (修复 UUID 格式)
--
-- 包含表:
-- 1. users: 用户信息
-- 2. shelters: 救助站/商店信息
-- 3. pets: 宠物信息
-- 4. adoption: 领养申请
-- 5. favorites: 收藏夹
-- 6. messages: 聊天记录
-- ==============================================================================

-- ------------------------------------------------------------------------------
-- 1. 清理旧表
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS public.messages;
DROP TABLE IF EXISTS public.favorites;
DROP TABLE IF EXISTS public.adoption;
DROP TABLE IF EXISTS public.applications; -- 旧表名清理
DROP TABLE IF EXISTS public.pets;
DROP TABLE IF EXISTS public.shelters;
DROP TABLE IF EXISTS public.owners; -- 旧表名清理
DROP TABLE IF EXISTS public.users;

-- ------------------------------------------------------------------------------
-- 2. 创建表结构
-- ------------------------------------------------------------------------------

-- 2.1 Users (用户) 表
CREATE TABLE public.users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ DEFAULT now(),
    email TEXT UNIQUE,
    name TEXT NOT NULL,
    avatar_url TEXT,
    role TEXT DEFAULT 'adopter' -- 'adopter' (领养人) or 'shelter_admin' (救助站管理员)
);

-- 2.2 Shelters (救助站) 表
CREATE TABLE public.shelters (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ DEFAULT now(),
    name TEXT NOT NULL,
    location TEXT,
    description TEXT,
    website TEXT,
    verified BOOLEAN DEFAULT false,
    owner_id UUID REFERENCES public.users(id) -- 关联到负责该救助站的用户
);

-- 2.3 Pets (宠物) 表
CREATE TABLE public.pets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ DEFAULT now(),
    name TEXT NOT NULL,
    breed TEXT,
    age TEXT,
    gender TEXT,
    weight TEXT,
    location TEXT,
    distance TEXT,
    description TEXT,
    image_url TEXT,
    gallery TEXT[],
    tags TEXT[],
    shelter_id UUID REFERENCES public.shelters(id), -- 关联到救助站
    category TEXT,
    adopted BOOLEAN DEFAULT false
);

-- 2.4 Adoption (领养申请) 表
CREATE TABLE public.adoption (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ DEFAULT now(),
    pet_id UUID REFERENCES public.pets(id),
    user_id UUID REFERENCES public.users(id), -- 申请人
    status TEXT DEFAULT 'pending', -- pending, approved, rejected
    message TEXT -- 申请留言
);

-- 2.5 Favorites (收藏夹) 表
CREATE TABLE public.favorites (
    user_id UUID REFERENCES public.users(id),
    pet_id UUID REFERENCES public.pets(id),
    created_at TIMESTAMPTZ DEFAULT now(),
    PRIMARY KEY (user_id, pet_id)
);

-- 2.6 Messages (消息/聊天) 表
CREATE TABLE public.messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ DEFAULT now(),
    sender_id UUID REFERENCES public.users(id),
    receiver_id UUID REFERENCES public.users(id),
    pet_id UUID REFERENCES public.pets(id), -- 可选：关联具体的宠物上下文
    content TEXT NOT NULL,
    is_read BOOLEAN DEFAULT false
);

-- ------------------------------------------------------------------------------
-- 3. 安全策略 (RLS)
-- 开发模式：允许所有操作
-- ------------------------------------------------------------------------------

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shelters ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.adoption ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Enable all for users" ON public.users FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Enable all for shelters" ON public.shelters FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Enable all for pets" ON public.pets FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Enable all for adoption" ON public.adoption FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Enable all for favorites" ON public.favorites FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Enable all for messages" ON public.messages FOR ALL USING (true) WITH CHECK (true);

-- ------------------------------------------------------------------------------
-- 4. 初始化 Mock 数据
-- 使用标准 UUID 格式 (8-4-4-4-12)
-- ------------------------------------------------------------------------------

-- 4.1 插入 Users (管理员/救助站负责人)
-- Sarah Jenkins (UUID: a0eebc99-9c0b-4ef8-bb6d-6bb9bd380001)
-- Mike Smith    (UUID: a0eebc99-9c0b-4ef8-bb6d-6bb9bd380002)
-- Alex Johnson  (UUID: a0eebc99-9c0b-4ef8-bb6d-6bb9bd380003)
INSERT INTO public.users (id, name, avatar_url, role)
VALUES
    ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380001', 'Sarah Jenkins', 'https://lh3.googleusercontent.com/aida-public/AB6AXuAOUHd8aqGw51uCsEK-de1jkRDuh8YReTlhUpMvXtKG1SAxrk_MiLxpi4p3kDKU3NnX8O6usy2-6PxR5ivWOyMVQdDK6g56_nqJdy85C79EF85o2C7cXJdXuIL0c3xTEsrWu2Cl1416cKRXJLtpJgPyME3NasIK2pPlUEpaPh0Xqpi6PJaYvsG1kVjOl3SNRQ0Lu5dGYa_lu5l-_YTOxAf9ViHJA1w9HUge0uVIPussWw-QADk1Ur33yj9WwRnLBBtRtCpOJZV6L5g', 'shelter_admin'),
    ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380002', 'Mike Smith', 'https://picsum.photos/seed/mike/200', 'shelter_admin'),
    ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380003', 'Alex Johnson', 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex', 'adopter');

-- 4.2 插入 Shelters
-- 爪爪救助站 (UUID: b0eebc99-9c0b-4ef8-bb6d-6bb9bd380001) -> Owner: Sarah
-- 流浪猫协会 (UUID: b0eebc99-9c0b-4ef8-bb6d-6bb9bd380002) -> Owner: Mike
INSERT INTO public.shelters (id, name, location, verified, owner_id)
VALUES
    ('b0eebc99-9c0b-4ef8-bb6d-6bb9bd380001', '爪爪救助站', '加州圣地亚哥', true, 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380001'),
    ('b0eebc99-9c0b-4ef8-bb6d-6bb9bd380002', '流浪猫协会', '旧金山', true, 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380002');

-- 4.3 插入 Pets
-- Buddy (UUID: c0eebc99-9c0b-4ef8-bb6d-6bb9bd380001) -> Shelter: 爪爪救助站
-- Luna  (UUID: c0eebc99-9c0b-4ef8-bb6d-6bb9bd380002) -> Shelter: 流浪猫协会
INSERT INTO public.pets (id, name, breed, age, gender, weight, location, distance, description, image_url, gallery, tags, shelter_id, category)
VALUES
    (
        'c0eebc99-9c0b-4ef8-bb6d-6bb9bd380001',
        'Buddy',
        '金毛寻回犬',
        '2 岁',
        '公',
        '14 kg',
        '加州圣地亚哥',
        '2.5 公里',
        'Buddy 是一个充满活力的小可爱，正在寻找永远的家。他喜欢在海滩漫步，在公园玩捡球游戏，还喜欢在看电影时蜷缩在沙发上。他学得很快，已经掌握了坐下、等待和握手等基本指令。',
        'https://lh3.googleusercontent.com/aida-public/AB6AXuAdSVTmqveb5wPNR9hJxB8j0_xEyldVlCOYf04iLTRuqHmtfYNeEZ59y2pSb4WAK9S3GBXjVko0pkOyEyJ037GAHwxlBaYtmkWnU2BiFi4McTSNGaT44nKY_qk5kR9mv1pKqaYbzp1sn2uXvxTG-1kboxW2D2ZGncbPmOIoR_TSYVnoQqiwGKfWe8gXYD4_972_uNqTgh07RJv-eGpCRTaMDeiclbJGEFCt9zRzz2xMWP4YCcBE5ieqpy1x5bElfciqnig1o4wMQng',
        ARRAY['https://lh3.googleusercontent.com/aida-public/AB6AXuBIK-0DIpLTrX8GpB_mFUqBcpLVMdaekq7DH69zsfKHkEix3AvhHcWdc5gEQ7xjbJihAczjqlWAzm-9_EUumi7rhYRi3udPiyEHbNBs0NNMZATLwomBQDHPC5S_g73YBKNq9Z7G2JQ4j_cOTlXCVjbPNmmPvtQj2pMv4CnqenPBl8prsv9sTTZZZnvU6th-ze_iKXMdpz44XmO8JH2NaocamkmHzQCYIU7ZMjyXlB7dJWqeJSlwS1TW3D-FF7aOPCXi1MWWMvmAPIs', 'https://lh3.googleusercontent.com/aida-public/AB6AXuDDSBYWh_KLfUV94HgvrbEVvXYlc8DYzBq2lWMou4K5QejZE9zh58RFuFOYJ52r8YfPNy6cg7hts6I_N2ZeUj8WxN2YBwGfvB_R8PwK_NwBwgIytGKqe4wn7Kffn1T5b2I1pKaQKvUVeawCR3kr-0kfRwDI0MB47CuQLyoN7IiQbaeAFt-k3O7AOfxTI-oq5SLJRHis71bhufMyfAy8H7rsPrOk4sM06OLjGuUom1VVknpk4LbWg0urG8bb5-zo4IqA0q82oG4rHjc', 'https://lh3.googleusercontent.com/aida-public/AB6AXuBNI4jQujEiq5elQgD4TCdG5sw2nLN_e0gMLWu6NWxbWS87c9PBn2m1_wnymC4s9yWS7JcS5_Gk5U9gH9I41sTkg1ETKeat0frBamiRhVvQQIj7k86r6nFE-8L49tfvOhodbuptOesQNv6zzR1VyHAE-fPqQgpuwyQZpsR5m_aoL56lPHmpzIZmg4cWLLN1uh7Z10frU3OqLtrluTK3V0gF3onoebMuxdpTtlsFkU8I-lWi4-b9XmjNubTgqQ0KPF-Buh2BfmSWxMg'],
        ARRAY['已接种疫苗', '已绝育', '对孩子友好'],
        'b0eebc99-9c0b-4ef8-bb6d-6bb9bd380001',
        'dog'
    ),
    (
        'c0eebc99-9c0b-4ef8-bb6d-6bb9bd380002',
        'Luna',
        '虎斑猫',
        '6 个月',
        '母',
        '3 kg',
        '旧金山',
        '4.0 公里',
        'Luna 是一只非常文静的小猫。她更喜欢安静的环境，会在你读书的时候坐在你的大腿上。',
        'https://lh3.googleusercontent.com/aida-public/AB6AXuCzRRTPIqzC97nRjPma0-0ctM3oCiQO3_J1BBMYFZ-PdG7SrzrsgFuE3e4xL7L-vBM0PpM-qZX0YbvAAbI1WssEXwjl3RRdLuTyg-DcBmoXNa6vAhs08kB9WfAiqwUjoYun_lxz5lbghtUKJmskxmQx3NGkgQgNTCW4vy9cuLWEJvE258lDNVP9W9WQf1vweQm5GkWy9lIaM1IQn-wmhP7RSJW9QTbQjOOpabjc5_1t-i5RWAdjLqIKwa1JsKawwiXG0Q4Ts27ri0Q',
        ARRAY[]::TEXT[],
        ARRAY['已接种疫苗'],
        'b0eebc99-9c0b-4ef8-bb6d-6bb9bd380002',
        'cat'
    );

-- 4.4 插入 Favorites (Mock for Alex)
-- User: Alex (a0ee...) -> Pet: Buddy (c0ee...0001)
INSERT INTO public.favorites (user_id, pet_id)
VALUES
    ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380003', 'c0eebc99-9c0b-4ef8-bb6d-6bb9bd380001');

-- 4.5 插入 Messages
-- Sender: Alex (a0ee...0003) -> Receiver: Sarah (a0ee...0001) -> Pet: Buddy (c0ee...0001)
INSERT INTO public.messages (sender_id, receiver_id, pet_id, content)
VALUES
    ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380003', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380001', 'c0eebc99-9c0b-4ef8-bb6d-6bb9bd380001', '您好，我对 Buddy 很感兴趣！');
