import { loginFlow } from '@/lib/login';
export const POST = (req) => loginFlow(req, { table: 'users', field: 'username', role: 'admin', cookie: 'sid', exp: '8h', maxAge: 28800 });
