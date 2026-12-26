import type { Role, AstrologerApplicationStatus } from "../entities/User.js";
export interface AuthUser { id: number; name: string; email: string; role: Role; astrologerStatus: AstrologerApplicationStatus | null; isVerified: boolean; }
declare global { namespace Express { interface Request { user?: AuthUser | null; } } }
