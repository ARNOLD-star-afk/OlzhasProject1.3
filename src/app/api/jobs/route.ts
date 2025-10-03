import { NextRequest, NextResponse } from 'next/server'
import { JobService } from '@/lib/jobs'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const keywords = searchParams.get('keywords')
    const location = searchParams.get('location')
    const jobType = searchParams.get('jobType')
    const company = searchParams.get('company')
    const salaryMin = searchParams.get('salaryMin')
    const salaryMax = searchParams.get('salaryMax')

    const filters = {
      keywords: keywords || undefined,
      location: location || undefined,
      jobType: jobType || undefined,
      company: company || undefined,
      salaryMin: salaryMin ? parseInt(salaryMin) : undefined,
      salaryMax: salaryMax ? parseInt(salaryMax) : undefined,
    }

    const jobs = await JobService.searchJobs(filters)
    return NextResponse.json({ jobs })
  } catch (error) {
    console.error('Get jobs error:', error)
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const jobData = await request.json()
    const newJob = await JobService.createJob(jobData)
    return NextResponse.json({ job: newJob }, { status: 201 })
  } catch (error) {
    console.error('Create job error:', error)
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}