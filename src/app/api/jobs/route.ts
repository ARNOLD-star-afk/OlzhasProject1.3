import { NextRequest, NextResponse } from 'next/server'
import { JobService } from '@/lib/jobs'

export async function GET(request: NextRequest) {
  try {
    await JobService.initializeSampleJobs()
    
    const { searchParams } = new URL(request.url)
    const filters = {
      keywords: searchParams.get('keywords') || undefined,
      location: searchParams.get('location') || undefined,
      jobType: searchParams.get('type') || undefined,
      company: searchParams.get('company') || undefined,
      salaryMin: searchParams.get('salaryMin') ? parseInt(searchParams.get('salaryMin')!) : undefined,
      salaryMax: searchParams.get('salaryMax') ? parseInt(searchParams.get('salaryMax')!) : undefined,
      datePosted: searchParams.get('datePosted') || undefined,
    }

    const jobs = await JobService.searchJobs(filters)
    
    return NextResponse.json(jobs)
  } catch (error) {
    console.error('Error fetching jobs:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}