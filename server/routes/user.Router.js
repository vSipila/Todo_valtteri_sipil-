import { Router } from 'express'
import jwt from 'jsonwebtoken'
import { pool } from '../helper/db.js'

const router = Router()


const signToken = (email) =>
  jwt.sign({ email }, process.env.JWT_SECRET || 'dev_secret', { expiresIn: '2h' })


router.post('/signup', async (req, res, next) => {
  try {
    const { user } = req.body
    if (!user || !user.email || !user.password) {
      return res.status(400).json({ message: 'Email and password required' })
    }

 
    const existing = await pool.query('SELECT id FROM appuser WHERE email = $1', [user.email])
    if (existing.rowCount > 0) {
      return res.status(409).json({ message: 'User already exists' })
    }

    
    
    await pool.query('INSERT INTO appuser (email, password) VALUES ($1, $2)', [
      user.email,
      user.password,
    ])

    
    const token = signToken(user.email)
    return res.status(201).json({ email: user.email, token })
  } catch (error) {
    return next(error)
  }
})


router.post('/signin', async (req, res, next) => {
  try {
    const { user } = req.body
    if (!user || !user.email || !user.password) {
      return res.status(400).json({ message: 'Email and password required' })
    }

    const result = await pool.query(
      'SELECT id, email, password FROM appuser WHERE email = $1',
      [user.email]
    )

    if (result.rowCount === 0) {
      return res.status(401).json({ message: 'Invalid email or password' })
    }

    const dbUser = result.rows[0]
    
    if (dbUser.password !== user.password) {
      return res.status(401).json({ message: 'Invalid email or password' })
    }

    const token = signToken(dbUser.email)
    return res.status(200).json({ email: dbUser.email, token })
  } catch (error) {
    return next(error)
  }
})

export default router