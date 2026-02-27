'use client'
import Link from 'next/link';
import Navbar from '../Navbar';
import Container from '../container';
import Image from 'next/image';
import { IoIosArrowForward } from "react-icons/io";
import Footer from '../footer';

const solutions = [
    {
        id: 1,
        image: '/images/card1.png',
        title: 'Innovating for Sustainability',
        description:
            'Delivering seamless connectivity, enhanced security, and high performance.',
        linkLabel: 'Read More',
        href: '#',
    },
    {
        id: 2,
        image: '/images/card2.png',
        title: 'Powering Inclusive Communities Powering Inclusive',
        description:
            'Delivering seamless connectivity, enhanced security, and high performance for robust and scalable networks. Delivering seamless connectivity, enhanced security, and high performance. ',
        linkLabel: 'Explore More',
        href: '#',
    },
    {
        id: 3,
        image: '/images/card3.png',
        title: 'Leading with Purpose',
        description:
            'Delivering seamless connectivity, enhanced security, and high performance for robust and scalable networks.',
        linkLabel: 'Explore More',
        href: '#',
    },
];



export default function HomePage() {
    return (
        <div className="min-h-screen">
            <Navbar />

            <section
                className="w-full h-[549px] md:h-[656px] flex items-center overflow-hidden bg-cover lg:bg-center bg-right bg-no-repeat"
                style={{ backgroundImage: `url('/images/banner.png')` }}
            >
                <Container>
                    <div className="relative  w-full mx-auto px-0 sm:px-6 flex justify-end">
                        <div className="w-full md:max-w-[600px]">

                            <p className="text-white mb-4 text-[16px] font-poppins font-light">
                                Data Center Transformation
                            </p>

                            <h2  className="text-[35px] md:text-[64px] font-medium font-poppins  text-white leading-tight mb-4">
                                Revolutionizing Your Data Center Infrastructure
                            </h2>


                            <p className="text-white font-extralight mb-6 leading-[30px]  font-poppins sm:leading-relaxed text-[16px] md:text-[18px]" >
                                Transform outdated systems into scalable, future-ready infrastructures with
                                advanced solutions to boost efficiency, reliability, and security.
                            </p>


                            <div className="flex flex-col sm:flex-row items-start  sm:items-center gap-5">

                                <Link
                                    href="/contact"
                                    className="inline-flex items-center justify-center bg-white text-black font-semibold font-poppins w-[169px] h-[46px]"
                                >
                                    Talk to an expert
                                </Link>

                                <Link
                                    href="/quote"
                                    className="inline-flex items-center justify-center font-poppins text-white font-medium"
                                >
                                    Get an instant quote
                                </Link>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>

            {/* section 2 */}

            <section className="w-full bg-white py-20 px-0 sm:px-6">
                <Container>
                    <h2 className="text-center font-poppins text-[24px] md:text-[42px] text-black font-medium uppercase  mb-10">
                        Cutting-Edge Solutions for Industry Leaders
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {solutions.map((item) => (
                            <div key={item.id} className="flex flex-col w-full h-full">

                                <div className="relative w-full" style={{ aspectRatio: '16/9' }}>
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        className="object-cover"
                                    />
                                </div>

                                <div className="pt-5 flex flex-col flex-1">
                                    <h3 className="text-black font-poppins font-medium mb-3 text-[22px] md:text-[25px]">
                                        {item.title}
                                    </h3>

                                    <p className="text-black mb-6 font-poppins text-[14px] md:text-[16px]">
                                        {item.description}
                                    </p>

                                    <div className="mt-auto">
                                        <Link
                                            href={item.href}
                                            className="inline-flex items-center gap-1 font-medium text-[#0070D2] text-[14px]"
                                        >
                                            {item.linkLabel}
                                            <IoIosArrowForward size={14} />
                                        </Link>
                                    </div>

                                </div>

                            </div>
                        ))}
                    </div>
                </Container>

            </section>


            <section className='w-full bg-white pb-24 px-0 sm:px-6'>

                <Container>

                    <div className="w-full relative md:max-w-[528px] h-auto md:h-[64px] mb-7 md:mb-0">
                        <p
                            aria-hidden="true"
                            className="absolute top-0 left-0 font-poppins font-extrabold text-[#EBEBEB]  md:text-[126px]  z-0 hidden md:block"
                        >
                            Portfolio
                        </p>

                        <h2 className="text-[19px] md:text-[36px] font-bold text-black font-poppins z-10 md:absolute md:bottom-[-100px] md:left-0">
                            My Awesome Portfolio
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 gap-3 lg:grid-cols-3 pt-0 md:gap-10 md:pt-[150px]">

                        <div className="w-full h-[213px] rounded-[21px] lg:col-span-1 md:h-[517px] bg-cover bg-top" style={{ backgroundImage: "url('/images/portfolio1.jpg')" }}>
                        </div>

                        <div className="w-full h-[213px] rounded-[21px] lg:col-span-2 md:h-[517px] bg-cover bg-top" style={{ backgroundImage: "url('/images/portfolio2.png')" }}>
                        </div>

                        <div className="w-full h-[213px] rounded-[21px] lg:col-span-2 md:h-[334px] bg-cover bg-top" style={{ backgroundImage: "url('/images/portfolio3.png')" }}>
                        </div>

                        <div className="w-full h-[213px] rounded-[21px] lg:col-span-1 md:h-[334px] bg-cover bg-top" style={{ backgroundImage: "url('/images/portfolio4.png')" }}>
                        </div>

                        <div className="w-full h-[213px] rounded-[21px] lg:col-span-1 md:h-[387px] bg-cover bg-top" style={{ backgroundImage: "url('/images/portfolio5.png')" }}>
                        </div>

                        <div className="w-full h-[213px] rounded-[21px] lg:col-span-1 md:h-[387px] bg-cover bg-top" style={{ backgroundImage: "url('/images/portfolio6.png')" }}>
                        </div>

                        <div className="w-full h-[213px] rounded-[21px] lg:col-span-1 md:h-[387px] bg-cover bg-top" style={{ backgroundImage: "url('/images/portfolio7.png')" }}>
                        </div>

                    </div>
                </Container>


            </section>

            <Footer/>


        </div>
    );
}
