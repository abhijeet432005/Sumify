import Link from 'next/link'
import React from 'react'
import { Button } from '../ui/button'
import { ArrowRight } from 'lucide-react'

const CTASection = () => {
    return (
        <section className='py-12 bg-gray-50/5 relative overflow-hidden'>
            <div className='py-12 lg:py-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 lg:pt-12'>
                <div
                    aria-hidden='true'
                    className='pointer-events-none absolute inset-0 -z-10 transform-gpu overflow-hidden blur-3xl'
                >
                    <div
                        style={{
                            clipPath: "polygon(74.1% 44.1%, 100% 61.1%, 97.5% 27.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 42.5% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
                        }}
                        className='relative left-[calc(50%-3rem)] aspect-1155/678 w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-linear-to-br from-emerald-500 via-teal-500 to-cyan-500 opacity-20 sm:left-[calc(40%-30rem)] sm:w-[72rem]'
                    />
                </div>
                <div className='flex flex-col items-center justify-center space-y-4 text-center'>
                    <div className='space-y-2'>
                        <h2 className='text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl'>Ready to Save Hours of Reading Time ?</h2>
                        <p className='mx-auto max-w-[700px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400'>Transform lengthy documents into clear, action insights with our AI-powered summarizer.</p>
                    </div>

                    <div className='flex flex-col gap-2 min-[400px]:flex-row justify-center'>
                        <div className=''>
                            <Button size='lg' variant={'link'} className='w-full min-[400px]:w-auto bg-linear-to-r from-slate-900 to-rose-500 hover:from-rose-500 hover:to-slate-900 hover:text-white text-white transition-all duration-300'>
                                <Link href='/#pricing' className='flex items-center justify-center px-6 py-6'>
                                    Get Started{' '}
                                    <ArrowRight className='ml-2 h-4 w-4 animate-pulse'/>
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default CTASection