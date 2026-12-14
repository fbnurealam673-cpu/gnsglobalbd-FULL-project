import { loginFlow } from '@/lib/login';
export const POST = (req) => loginFlow(req, { table: 'students', field: 'email', role: 'student', cookie: 'stu', exp: '7d', maxAge: 604800 });
