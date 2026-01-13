import React from 'react'
import PricingCard from './PricingCard/PricingCard'

const PricingSection = () => {
    const plans = [
        {
            name: "Basic",
            id: 'basic',
            price: 9,
            description: "For professionals and teams",
            items: [
                '5 PDF summaries per month',
                'Standard processing speed',
                'Email support',
            ],
            paymentLink: '',
            priceId: ''
        },
        {
            name: "Pro",
            id: 'pro',
            price: 19,
            description: "For professionals and teams",
            items: [
                'Unlimited PDF summaries',
                'Priority processing',
                '24/7 priority support',
                'Markdown Export'
            ],
            paymentLink: '',
            priceId: ''
        }
    ]

    return (
        <section className='relative overflow-hidden bg-gray-50/10' id='pricing'>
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
            <div className='py-12 lg:py-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 lg:pt-12'>
                <div className='flex items-center justify-center w-full pb-12'>
                    <h2 className='uppercase font-bold text-xl mb-8 text-rose-500'>Pricing</h2>
                </div>
                <div className='relative flex justify-center flex-col lg:flex-row items-center lg:items-stretch gap-8'>
                    {plans.map((plan) => (
                        <PricingCard key={plan.id} {...plan} />
                    ))}
                </div>

            </div>
        </section>
    )
}

export default PricingSection