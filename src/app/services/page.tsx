
import Contact from '@/components/shares/contact/contact'
import FAQ from '@/components/ui/faq'
import ServiceCards from '@/components/views/service'
import React from 'react'

export const dynamic = 'force-dynamic';

export default function page() {
    return (
        <>
            <ServiceCards />
            <FAQ />
            <Contact />
        </>
    )
}
