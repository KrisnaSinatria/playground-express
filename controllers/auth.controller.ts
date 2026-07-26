import type { Request, Response } from 'express'
import { supabase } from '../supabase.js'
import type { AuthenticatedRequest } from '../middlewares/auth.middleware.js'

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ success: false, error: 'Email and password are required' })
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error || !data.session) {
      return res.status(401).json({ success: false, error: error?.message || 'Login failed' })
    }

    return res.status(200).json({
      success: true,
      message: 'Login successful',
      token: data.session.access_token,
      user: {
        id: data.user.id,
        email: data.user.email,
      }
    })
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message })
  }
}

export const logout = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { error } = await supabase.auth.signOut()

    if (error) {
      return res.status(400).json({ success: false, error: error.message })
    }

    return res.status(200).json({
      success: true,
      message: 'Logout successful. Please delete your local access token.'
    })
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message })
  }
}
