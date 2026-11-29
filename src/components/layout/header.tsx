"use client"
import { GlassmorphismNavBar } from "../ui/navbar";

// Menu items.
const kredoNavItems = [
    {
        name: "HOME",
        url: '/'
    },
    {
        name: 'ABOUT',
        url: '/about'
    },
    {
        name: 'SERVICES',
        url: '/services'
    },
    {
        name: 'FAQs',
        url: '/faqs'
    },
    {
        name: 'TERMS',
        url: '/terms'
    },
];

function Header(){
    return(
        <GlassmorphismNavBar items={kredoNavItems} />
    );
}

export { Header };
