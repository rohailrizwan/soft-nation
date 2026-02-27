'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MdMenu, MdClose } from 'react-icons/md';
import Container from './container';

const navLinks = [
    { label: 'Brands', href: '#' },
    { label: 'About Us', href: '#' },
    { label: 'Services', href: '#' },
    { label: 'Solutions', href: '#' },
    { label: 'Resource Hub', href: '#' },
    { label: 'Support', href: '#' },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-white shadow-sm h-[60px] lg:h-[94px] w-full flex items-center relative z-50">
            <Container>
                <div className="flex items-center justify-between h-full">

                    <div className="flex-shrink-0">
                        <Link href="/">
                            <Image
                                src="/images/ormlogo.png"
                                alt="ORM Systems"
                                width={108}
                                height={45}
                                className="object-contain w-[55px] h-[23px] lg:w-[103px] lg:h-[45px]"
                                priority
                            />
                        </Link>
                    </div>

                    <div className="hidden lg:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                // key={link.href}
                                href={link.href}
                                className="text-[#000000] text-[14px] font-poppins font-medium uppercase"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="lg:hidden flex justify-center items-center w-[32px] h-[25px]"
                    >
                        {isOpen ? (
                            <MdClose size={28} color="#1B1C1D" />
                        ) : (
                            <MdMenu size={28} color="#1B1C1D" />
                        )}
                    </button>

                    <div className="hidden lg:block w-[181px] h-[45px]">
                        <Link
                            href="#"
                            className="bg-black tracking-[0.05em] text-white text-[14px] font-poppins  font-medium  w-full h-full rounded-md flex items-center justify-center"
                        >
                            GET A QUOTE
                        </Link>
                    </div>

                </div>
            </Container>


            <div className={`lg:hidden absolute top-[60px] left-0 w-full bg-white shadow-lg overflow-hidden transition-all duration-300 ease-in-out z-40 ${
                isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
            }`}>
                <div className="px-4 py-6 flex flex-col space-y-4 items-start">
                    {navLinks.map((link) => (
                        <Link
                            href={link.href}
                            className="text-[#000000] text-[14px] font-poppins font-medium uppercase text-left"
                            onClick={() => setIsOpen(false)}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <div className="pt-4 border-t border-gray-200 w-full">
                        <Link
                            href="#"
                            className="bg-black tracking-[0.05em] text-white text-[14px] font-poppins font-medium w-full h-[45px] rounded-md flex items-center justify-center"
                            onClick={() => setIsOpen(false)}
                        >
                            GET A QUOTE
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}