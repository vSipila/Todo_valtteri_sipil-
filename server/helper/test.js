import fs from 'fs'
import path from 'path'
import { pool } from './db.js'
import jwt from 'jsonwebtoken'
import { hash } from 'bcrypt'


const __dirname = import.meta.dirname


const initializeTestDb = () => {
  const sql = fs.readFileSync(path.resolve(__dirname, '../tiedosto.sql'), 'utf8')
  pool.query(sql, (err) => {
    if (err) {
      console.error('Error initializing test database:', err)
    } else {
      console.log('Test database initialized successfully')
    }
  })
}


const insertTestUser = (user) => {
  hash(user.password, 10, (err, hashedPassword) => {
    if (err) throw err
    pool.query(
      'INSERT INTO account (email, password) VALUES ($1, $2)',
      [user.email, hashedPassword],
      (err) => {
        if (err) throw err
        console.log('✅ Test user inserted')
      }
    )
  })
}


const getToken = (email) => {
  return jwt.sign({ email }, process.env.JWT_SECRET)
}

export { initializeTestDb, insertTestUser, getToken }
