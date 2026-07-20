import { NextResponse } from 'next/server';
import { sanityClientWrite } from '@/libs/sanity';
import crypto from 'crypto';

function hashPassword(password: string) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derivedKey = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derivedKey}`;
}

export async function POST(req: Request) {
  try {
    const { email, name, password } = await req.json();
    
    // Normalize email to lowercase
    const normalizedEmail = email.toLowerCase();

    // 1. Check if the user already exists
    const existingUser = await sanityClientWrite.fetch(
      `*[_type == "user" && email == $email][0]`,
      { email: normalizedEmail }
    );

    if (existingUser) {
      return new NextResponse('A user with this email already exists', { status: 400 });
    }

    // 2. Create the user document directly
    const hashedPassword = hashPassword(password);
    const user = await sanityClientWrite.create({
      _type: 'user',
      email: normalizedEmail, // Save normalized lowercase email
      name,
      password: hashedPassword,
      isAdmin: false,
    });

    return NextResponse.json(user, { status: 201 });
  } catch (error: any) {
    console.error('Registration pipeline failed:', error);
    return new NextResponse(error?.message || 'Internal Registration Error', { status: 500 });
  }
}