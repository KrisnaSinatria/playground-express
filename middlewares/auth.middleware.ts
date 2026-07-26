import type { Request, Response, NextFunction } from 'express'
import { supabase } from '../supabase.js' 

export interface AuthenticatedRequest extends Request {
  user?: any
}

export const requireAuth = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, error: 'Unauthorized: Missing token' })
    }

    const token = authHeader.split(' ')[1]

    const { data: { user }, error } = await supabase.auth.getUser(token)

    if (error || !user) {
      return res.status(401).json({ success: false, error: 'Unauthorized: Invalid or expired token' })
    }

    req.user = user

    next()
  } catch (error: any) {
    return res.status(401).json({ success: false, error: error.message })
  }
}
