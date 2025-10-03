import { NextRequest, NextResponse } from 'next/server'
import { AuthService } from '@/lib/auth'
import { sanitizeInput, validateEmail, validatePassword, validateUserType } from '@/lib/validation'

export async function POST(request: NextRequest) {
  try {
    const userData = await request.json()

    const { email, password, confirmPassword, firstName, lastName, userType } = userData

    if (!email || !password || !firstName || !lastName || !userType) {
      return NextResponse.json(
        { message: 'All required fields must be provided' },
        { status: 400 }
      )
    }

    if (!validateEmail(email)) {
      return NextResponse.json(
        { message: 'Invalid email format' },
        { status: 400 }
      )
    }

    if (!validateUserType(userType)) {
      return NextResponse.json(
        { message: 'Invalid user type' },
        { status: 400 }
      )
    }

    if (password !== confirmPassword) {
      return NextResponse.json(
        { message: 'Passwords do not match' },
        { status: 400 }
      )
    }

    const passwordValidation = validatePassword(password)
    if (!passwordValidation.valid) {
      return NextResponse.json(
        { message: passwordValidation.message },
        { status: 400 }
      )
    }

    // Sanitize inputs
    const sanitizedData = {
      ...userData,
      email: sanitizeInput(email.toLowerCase()),
      firstName: sanitizeInput(firstName),
      lastName: sanitizeInput(lastName),
      companyName: userData.companyName ? sanitizeInput(userData.companyName) : undefined,
      industry: userData.industry ? sanitizeInput(userData.industry) : undefined
    }

    // Validate userType
    if (!['job_seeker', 'employer'].includes(userType)) {
      return NextResponse.json(
        { message: 'Invalid user type' },
        { status: 400 }
      )
    }

    // Validate employer-specific fields
    if (userType === 'employer' && (!userData.companyName || !userData.companySize || !userData.industry)) {
      return NextResponse.json(
        { message: 'Company information is required for employers' },
        { status: 400 }
      )
    }

    // Check if user already exists
    const existingUser = await AuthService.getUserByEmail(email)
    if (existingUser) {
      return NextResponse.json(
        { message: 'User with this email already exists' },
        { status: 409 }
      )
    }

    // Create new user
    const newUser = await AuthService.createUser(sanitizedData)

    // Remove password from response
    const { password: _, ...userWithoutPassword } = newUser

    return NextResponse.json({
      message: 'User created successfully',
      user: userWithoutPassword
    }, { status: 201 })
  } catch (error) {
    console.error('Registration error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}