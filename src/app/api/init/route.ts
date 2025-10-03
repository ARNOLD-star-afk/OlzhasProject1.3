import { NextResponse } from 'next/server'
import { JobService } from '@/lib/jobs'

export async function POST() {
  try {
    await JobService.initializeSampleJobs()
    return NextResponse.json({ message: 'Sample jobs initialized successfully' })
  } catch (error) {
    console.error('Error initializing sample jobs:', error)
    return NextResponse.json({ message: 'Failed to initialize sample jobs' }, { status: 500 })
  }
}